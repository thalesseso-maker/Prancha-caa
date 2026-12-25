import {Composition} from 'remotion';
import {Narracao, type Legendas} from './Narracao';

const FPS = 30;

export const Root = () => (
  <Composition
    id="Narracao"
    component={Narracao}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={FPS}
    defaultProps={{duracao: 1, telas: []} as Legendas}
    calculateMetadata={({props}) => ({
      durationInFrames: Math.max(1, Math.ceil(props.duracao * FPS)),
    })}
  />
);
