"""AI·금융 글감 페이지 + 법령 검토 서버.

실행:  python server.py            (http://127.0.0.1:8766/klaw_blog_ex.html)

상위 폴더의 law-review-server.py 를 고치지 않고 불러와 /api/review 를 그대로 쓴다.
"""
import argparse
import importlib.util
import re
import sys
import webbrowser
from http.server import ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

HERE = Path(__file__).resolve().parent
PAGE = "klaw_blog_ex.html"
# 목록에 있는 파일만 제공한다
FILES = {
    PAGE: "text/html; charset=utf-8",
    "intro.mp4": "video/mp4",
    "intro-poster.jpg": "image/jpeg",
    "fonts/NadeulmokSans-Regular.woff2": "font/woff2",
    "fonts/NadeulmokSans-Bold.woff2": "font/woff2",
    "fonts/NadeulmokSans-ExtraBold.woff2": "font/woff2",
}

sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("law_review", HERE.parent / "law-review-server.py")
law = importlib.util.module_from_spec(spec)
spec.loader.exec_module(law)

law.MCP_NAMES = ["korean-law-oc"]
law.SYSTEM += """

추가 지침(금융·AI 글):
- 초안이 투자 상품, 종목, 수익을 다루면 자본시장과 금융투자업에 관한 법률이나 금융소비자 보호에 관한 법률의
  관련 조문도 get_law_text 로 조회해 ads 항목에서 함께 봅니다.
- 초안이 전자금융, 송금, 접근매체, 세금 등 법령상 규칙을 설명하면 해당 조문을 조회해 설명이 맞는지
  facts 항목에서 확인하고, 조회한 조문을 citations 에 적습니다.
- findings 의 각 항목에 "proof" 를 추가해, 그 문구를 그대로 쓰려면 갖춰야 할 증빙(공식 발표문, 계약서,
  이용 허락 기록, 공시, 통계 원자료 등)을 구체적으로 적습니다. toCheck 에도 확인할 증빙을 적습니다.
- findings 의 각 항목에 "replacement" 도 추가합니다. 사용자가 버튼을 누르면 초안의 quote 자리에 그대로 들어갑니다.
  · quote 는 초안의 제목, 도입부, 본문 중 한 곳에서 글자, 띄어쓰기, 문장부호까지 똑같이 옮긴 온전한 문장으로 적습니다.
    줄임표로 줄이거나 떨어진 문장을 합치지 않습니다. 서로 다른 항목의 quote 는 겹치지 않게 합니다.
  · replacement 는 quote 를 대신할 완성된 문장만 적습니다. 설명, 따옴표, 대괄호 빈칸을 넣지 않고,
    초안과 조회한 조문에 없는 사실을 새로 만들지 않으며, 앞뒤 문장과 말투를 맞춥니다.
  · 증빙을 확인해야만 풀리거나 문장만 바꿔서는 해결되지 않으면 replacement 를 빈 문자열로 둡니다.
  · suggestion 에는 무엇을 왜 그렇게 고치는지 한 문장으로 설명합니다.
- 조회가 시간 초과 등으로 실패하면 한 번만 다시 시도합니다."""


class Handler(law.Handler):
    def do_GET(self):
        if not self.local_request():
            return self.send(403, {"error": "허용되지 않은 요청입니다."})
        name = unquote(urlsplit(self.path).path).lstrip("/") or PAGE
        if name == "api/health":
            return self.send(200, {"ok": True})
        target = HERE / name
        if name not in FILES or not target.is_file():
            return self.send(404, {"error": "제공하지 않는 경로입니다."})
        data = target.read_bytes()
        # 영상 탐색에 필요한 구간 요청
        part = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
        if not part or int(part[1]) >= len(data):
            return self.send(200, data, FILES[name])
        start = int(part[1])
        chunk = data[start:int(part[2]) + 1 if part[2] else None]
        self.send_response(206)
        self.send_header("Content-Type", FILES[name])
        self.send_header("Content-Range", f"bytes {start}-{start + len(chunk) - 1}/{len(data)}")
        self.send_header("Content-Length", str(len(chunk)))
        self.end_headers()
        self.wfile.write(chunk)

    def do_POST(self):
        if self.headers.get("X-Review-Consent") != "1":
            return self.send(403, {"error": "초안 전송에 동의해야 검토할 수 있습니다."})
        super().do_POST()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8766)
    parser.add_argument("--no-open", action="store_true")
    args = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)
    server = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    address = f"http://127.0.0.1:{args.port}/{PAGE}"
    print(f"열림: {address}  (끝내려면 Ctrl+C)")
    if not args.no_open:
        webbrowser.open(address)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
