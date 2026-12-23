# AI·금융 글감 데스크

공개 블로그 글 10편의 주제를 골라 기사 도입부와 초안을 시작하는 한 페이지짜리 도구입니다.

**바로 보기: https://kangjinhozzio.github.io/klaw-blog/**

[![소개 영상 미리보기](intro-poster.jpg)](https://kangjinhozzio.github.io/klaw-blog/)

## QR 코드

휴대폰 카메라로 비추면 바로 열립니다.

| 라이브 페이지 | 깃허브 저장소 |
|:---:|:---:|
| <a href="https://kangjinhozzio.github.io/klaw-blog/"><img src="docs/qr-page.png" width="200" alt="라이브 페이지 접속 QR 코드"></a> | <a href="https://github.com/KangJinHoZzio/klaw-blog"><img src="docs/qr-repo.png" width="200" alt="깃허브 저장소 접속 QR 코드"></a> |
| https://kangjinhozzio.github.io/klaw-blog/ | https://github.com/KangJinHoZzio/klaw-blog |

## 할 수 있는 일

| 기능 | 라이브 사이트 | 내 PC 서버 |
|---|:---:|:---:|
| 분야별로 글감 보기 | O | O |
| 제목, 도입부, 본문 초안 편집 (브라우저에 저장) | O | O |
| 게시 전에 확인할 사실 점검 | O | O |
| 출처와 함께 복사 | O | O |
| 법령 검토와 수정 제안 적용 | X | O |

법령 검토는 저작권, 개인정보·초상, 표시광고, 협찬·제휴, 명예훼손, 사실·출처를 살펴봅니다.
Claude Code가 한국법령 MCP로 법령 원문을 조회하는 방식이라 라이브 사이트에서는 작동하지 않습니다.

## 사용 방법

### 초안 쓰기

1. 목록 위의 분야 버튼으로 글감을 좁힙니다.
2. 마음에 드는 글의 **도입 글 쓰기**를 누르면 편집기에 제목, 도입부, 본문 초안이 들어옵니다.
3. 내 문장으로 고칩니다. 고친 내용은 브라우저에 자동으로 저장됩니다.
4. **게시 전에 확인할 사실**을 하나씩 확인하고 체크합니다. 링크가 있는 항목은 옆의 링크로 공식 자료를 엽니다.
5. **출처와 함께 복사**를 눌러 블로그 편집기에 붙여 넣습니다. 참고한 글의 제목, 작성자, 주소가 끝에 함께 붙습니다.

처음 초안으로 돌아가려면 **처음 초안으로 되돌리기**를 두 번 누릅니다.

### 법령 검토하기 (내 PC 서버에서만)

1. 아래 [내 PC에서 실행](#내-pc에서-실행)대로 서버를 켜고 글을 고릅니다.
2. 전송 동의에 체크하고 **법령 검토하기**를 누릅니다. 1~3분쯤 걸립니다.
3. 항목별 결과와 근거 조문을 읽고, 맞는 제안만 **이 제안 적용**으로 반영합니다. 여러 개를 골라 한꺼번에 적용할 수도 있습니다.
4. 잘못 적용했다면 **적용 취소**를 누릅니다. 고친 뒤에는 다시 검토합니다.

## 사용할 때 주의할 점

- **초안을 그대로 게시하지 마세요.** 사실 확인 체크는 직접 확인했다는 표시일 뿐, 자동으로 검증하지 않습니다. 확인하지 않은 항목이 있어도 복사는 됩니다.
- **중요한 초안은 따로 보관하세요.** 저장 내용은 지금 쓰는 브라우저에만 있습니다. 방문 기록과 사이트 데이터를 지우면 사라지고, 다른 기기나 라이브 사이트와 내 PC 서버 사이에는 옮겨지지 않습니다.
- **함께 쓰는 컴퓨터에서는 초안이 남습니다.** 같은 브라우저를 쓰는 다른 사람이 볼 수 있습니다.
- **개인정보나 공개하면 안 되는 내용은 법령 검토에 넣지 마세요.** 초안과 원문 주소가 Claude Code로 전송됩니다.
- **자동 검토는 필요할 때만 켜세요.** 켜 두면 15초 동안 고치지 않을 때마다 바뀐 초안을 검토해 Claude 사용량이 듭니다.
- **법령 검토는 한 번에 한 건, 8,000자까지입니다.**
- **'신호 없음'은 적법하다는 뜻이 아닙니다.** '검토 보류'나 '원문 조회 실패'가 나온 조문은 국가법령정보센터에서 직접 확인하세요.
- **글감은 2026년 12월 23일 기준입니다.** 자동으로 갱신되지 않으며, 원문이 수정되거나 삭제될 수 있습니다.

## 내 PC에서 실행

```
python server.py
```

`http://127.0.0.1:8766/klaw_blog_ex.html` 이 열립니다. 준비물은 다음과 같습니다.

- Python 3
- 상위 폴더의 `law-review-server.py`. **이 저장소에는 들어 있지 않으며, 없으면 `server.py`가 실행되지 않습니다.**
- 법령 검토를 쓰려면 Claude Code와, 사용자 설정에 `korean-law-oc` 이름으로 등록한 한국법령 MCP

법령 검토를 누르면 초안과 원문 주소가 Claude Code로 전송되고 Claude 사용량이 듭니다.

법령 검토 없이 페이지만 보려면 `klaw_blog_ex.html`을 브라우저로 열면 됩니다.

## 참고한 블로그 글

네이버 블로그 검색으로 2026년 12월 23일에 조회했습니다. 조회수와 인기 순위는 확인하지 않았습니다.

| 분야 | 원문 | 작성자 |
|---|---|---|
| 은행과 AI | [AI 에이전트 은행 거래, 지금 될까? 차단 근거와 5계층 방어법](https://blog.naver.com/nacfchj/224527560023) | nacfchj |
| 은행과 AI | [SAP·Pigment 인수 협상과 금융 ChatGPT, AI 업무 연결의 조건_12.23(트렌드)](https://blog.naver.com/shinhyun0000/224527572427) | shinhyun0000 |
| 보안 | [미국 의회, 금융기관에 양자내성암호 도입 촉구… AI 시대 금융 보안의 새로운 전환점](https://blog.naver.com/sijk12345/224527565197) | sijk12345 |
| 보안 | [AI에게 내 계정 비밀번호를 맡겨도 괜찮을까?](https://blog.naver.com/noting1/224527572596) | noting1 |
| 플랫폼 | [AI 비서 피클·메타 뮤즈 줄차단 사태 총정리! 네이버·쿠팡·아마존은 왜 막았을까?](https://blog.naver.com/pikipiki_2/224527571963) | pikipiki_2 |
| 투자와 자산 | [퇴직연금 IRP 해지, AI 일임만 끝내면 상품과 세금은?](https://blog.naver.com/windws95/224527487097) | windws95 |
| 투자와 자산 | [[월가 팟캐스트]26/12/22_AI 부채는 2027년이 정점! 은행은 금리 인상을 버틸까 모건스탠리·골드만삭스·UBS 월가팟캐스트·AI부채·은행주](https://blog.naver.com/bibimbap_invest/224527572822) | bibimbap_invest |
| 투자와 자산 | [엔비디아 신용등급 강등·반도체 수출규제에 뉴욕증시 하락, 국내 증시는 저가 매수](https://blog.naver.com/goot14/224527572324) | goot14 |
| 투자와 자산 | [제논(0158J0) 상장일 12월 24일 총정리, 공모가 8,000원·유통물량 26.80%·보호예수 일정 체크](https://blog.naver.com/gongmoju82/224527528954) | gongmoju82 |
| 보안 | [오늘의 보안 뉴스 정리 (2026년 12월 23일) 주요 개인정보 유출·해킹 주의보와 예방 수칙](https://blog.naver.com/jjoastyle/224527573363) | jjoastyle |

## 사실 확인에 쓸 공식 자료

기관 첫 화면으로 연결되는 링크가 많으므로, 해당 자료는 사이트 안에서 찾아야 합니다.

| 분류 | 자료 |
|---|---|
| 법령 | [전자금융거래법 제6조](https://www.law.go.kr/법령/전자금융거래법/제6조), [소득세법 제129조](https://www.law.go.kr/법령/소득세법/제129조) |
| 국내 기관 | [금융위원회](https://www.fsc.go.kr/), [개인정보보호위원회](https://www.pipc.go.kr/), [정책브리핑](https://www.korea.kr/) |
| 공시와 시장 자료 | [전자공시 DART](https://dart.fss.or.kr/), [공시 KIND](https://kind.krx.co.kr/), [KRX 정보데이터시스템](https://data.krx.co.kr/), [로보어드바이저 테스트베드](https://testbed.koscom.co.kr/) |
| 해외 기관 | [미국 하원 금융서비스위원회](https://financialservices.house.gov/), [미국 의회 법안 검색](https://www.congress.gov/), [유럽중앙은행](https://www.ecb.europa.eu/) |
| 기업과 언론 | [SAP 뉴스센터](https://news.sap.com/), [OpenAI 발표문](https://openai.com/index/chatgpt-financial-services-updates/), [세일포인트](https://www.sailpoint.com/), [KB국민은행](https://obank.kbstar.com/), [Morgan Stanley](https://www.morganstanley.com/), [전자신문](https://www.etnews.com/) |

## 파일 구성

| 경로 | 내용 |
|---|---|
| `klaw_blog_ex.html` | 본 페이지 (글감, 편집기, 법령 검토 화면) |
| `index.html` | 본 페이지로 연결 |
| `server.py` | 로컬 서버와 법령 검토 추가 지침 |
| `intro.mp4`, `intro-poster.jpg` | 소개 영상과 대표 이미지 |
| `docs/` | 라이브 페이지와 저장소 QR 코드 |
| `intro-video/` | 소개 영상의 Remotion 소스와 렌더 스크립트. 렌더에 필요한 TTF 글꼴(`intro-video/public/fonts/`)은 들어 있지 않습니다. |
| `fonts/` | 나들목체 웹폰트와 라이선스 |

## 권리와 면책

- 각 블로그 글의 권리는 작성자에게 있습니다. 원문의 문장과 이미지는 옮기지 않았고, 제목과 링크만 출처로 적었습니다.
- 초안은 AI가 작성했으며 블로그 글의 내용을 검증하지 않았습니다. 게시 전에 사실을 직접 확인하세요.
- 투자 권유가 아닙니다. 법령 검토 결과는 AI의 참고 의견이며 적법성을 보장하지 않습니다.
- 나들목체(Nadeulmok Sans)는 [SIL Open Font License 1.1](fonts/OFL.txt)을 따릅니다. 나눔스퀘어라운드와 Nunito를 수정한 글꼴입니다.
