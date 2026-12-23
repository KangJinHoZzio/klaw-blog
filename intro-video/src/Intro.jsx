import { useEffect, useState } from 'react';
import { AbsoluteFill, Easing, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useDelayRender, useVideoConfig } from 'remotion';

const INK = '#12352A';
const PINE = '#0F3D2E';
const BERRY = '#A61B2B';
const GOLD = '#F2C14E';
const FONT = '"Nadeulmok Video", sans-serif';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };

const ASK = '이번 달 월세 좀 보내 줘';
const DRAFT = '상품을 알아보는 일과 내 돈을 움직이는 일 사이에는 아직 넘어야 할 문턱이 있습니다.';
const HEADS = ['AI는 은행 일을', '어디까지 할 수 있을까?', '편리함 뒤에 남는 질문', '내 문장으로 시작하기'];

const useFonts = () => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([['Regular', '400'], ['Bold', '700'], ['ExtraBold', '800']].map(([name, weight]) =>
      new FontFace('Nadeulmok Video', `url(${staticFile(`fonts/NadeulmokSans-${name}.ttf`)})`, { weight }).load()
        .then((face) => document.fonts.add(face))))
      .then(() => continueRender(handle)).catch(cancelRender);
  }, [handle, continueRender, cancelRender]);
};

/* 장면: 아래에서 올라오며 나타나고 끝에서 사라진다 */
const Scene = ({ lines, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ padding: '74px 90px', opacity: interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], clamp) }}>
      {lines.map((line, i) => {
        const s = spring({ frame: frame - i * 6, fps, config: { damping: 200 } });
        return <div key={line} style={{ font: `800 72px/1.32 ${FONT}`, color: 'white', opacity: s, translate: `0px ${(1 - s) * 40}px` }}>{line}</div>;
      })}
      <div style={{ flex: 1, position: 'relative', marginTop: 40 }}>{children}</div>
    </AbsoluteFill>
  );
};

const Pop = ({ at, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - at, fps, config: { damping: 14, stiffness: 130 } });
  return <div style={{ ...style, opacity: Math.min(1, s), scale: String(0.8 + 0.2 * s) }}>{children}</div>;
};

const bubble = { position: 'absolute', borderRadius: 34, padding: '24px 40px', font: `700 44px ${FONT}` };

const Transfer = () => {
  const frame = useCurrentFrame();
  const approved = frame >= 94;
  return (
    <Scene lines={HEADS.slice(0, 2)}>
      <Pop at={18} style={{ ...bubble, right: 0, top: 0, background: 'white', color: INK }}>
        {ASK.slice(0, Math.floor(interpolate(frame, [22, 46], [0, ASK.length], clamp)))}&nbsp;
      </Pop>
      <Pop at={52} style={{ ...bubble, left: 0, top: 118, background: INK, color: 'white' }}>송금을 준비했어요</Pop>
      <Pop at={64} style={{ ...bubble, left: 0, top: 236, background: approved ? '#CDEBD9' : GOLD, color: INK, scale: undefined }}>
        <span style={{ display: 'inline-block', scale: String(interpolate(frame, [90, 94, 102], [1, 0.9, 1], clamp)) }}>{approved ? '✓ 승인했습니다' : '내가 직접 승인'}</span>
      </Pop>
    </Scene>
  );
};

const Permissions = () => {
  const frame = useCurrentFrame();
  return (
    <Scene lines={[HEADS[2]]}>
      {[['메일 읽기', null], ['계좌 조회', 54], ['자동 이체', 74]].map(([name, off], i) => {
        const on = off === null ? 1 : interpolate(frame, [off, off + 10], [1, 0], { ...clamp, easing: Easing.inOut(Easing.ease) });
        return (
          <Pop key={name} at={14 + i * 8} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', color: INK, borderRadius: 28, padding: '30px 44px', marginBottom: 24, font: `700 44px ${FONT}` }}>
            {name}
            <div style={{ width: 132, height: 68, borderRadius: 34, background: on > 0.5 ? PINE : '#B5C2BC', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 8, left: 8 + on * 64, width: 52, height: 52, borderRadius: 26, background: 'white' }} />
            </div>
          </Pop>
        );
      })}
    </Scene>
  );
};

const Draft = () => {
  const frame = useCurrentFrame();
  const n = Math.floor(interpolate(frame, [20, 86], [0, DRAFT.length], clamp));
  return (
    <Scene lines={[HEADS[3]]}>
      <Pop at={10} style={{ background: 'white', borderRadius: 32, padding: '44px 52px', height: 430, color: INK }}>
        <div style={{ font: `700 36px ${FONT}`, color: BERRY, marginBottom: 20 }}>초안 편집기</div>
        <div style={{ font: `400 52px/1.65 ${FONT}`, wordBreak: 'keep-all', height: 180 }}>
          {DRAFT.slice(0, n)}
          <span style={{ display: 'inline-block', width: 4, height: 46, background: BERRY, verticalAlign: 'middle', opacity: Math.floor(frame / 12) % 2 ? 0 : 1 }} />
        </div>
      </Pop>
      <Pop at={90} style={{ position: 'absolute', left: 52, top: 318, background: INK, color: 'white', borderRadius: 20, padding: '16px 32px', font: `700 36px ${FONT}` }}>✓ 출처 표시</Pop>
    </Scene>
  );
};

/* 영상 길이 동안 정수 번 떨어져야 반복 재생이 매끄럽다 */
const Snow = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  return new Array(70).fill(0).map((_, i) => {
    const size = 5 + random(`s${i}`) * 11;
    const laps = 1 + Math.floor(random(`l${i}`) * 3);
    const y = (random(`y${i}`) + (frame / durationInFrames) * laps) % 1;
    const sway = Math.sin((frame / durationInFrames) * Math.PI * 2 * laps + i) * 18;
    return <div key={i} style={{ position: 'absolute', left: random(`x${i}`) * width + sway, top: y * (height + 30) - 30, width: size, height: size, borderRadius: size, background: 'white', opacity: 0.25 + random(`o${i}`) * 0.4 }} />;
  });
};

/* [장면, 시작 프레임, 길이] 합계는 index.jsx 의 durationInFrames 와 같아야 한다 */
const SCENES = [[Transfer, 0, 135], [Permissions, 135, 125], [Draft, 260, 160]];

export const Intro = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ backgroundColor: BERRY }}>
      <Snow />
      {SCENES.map(([Part, from, length]) => (
        <Sequence key={from} from={from} durationInFrames={length}>
          <Part />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
