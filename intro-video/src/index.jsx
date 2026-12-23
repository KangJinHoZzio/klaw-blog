import { Composition, registerRoot } from 'remotion';
import { Intro } from './Intro';

const Root = () => <Composition id="Intro" component={Intro} durationInFrames={420} fps={30} width={1280} height={800} />;

registerRoot(Root);
