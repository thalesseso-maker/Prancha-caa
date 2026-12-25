import {Composition} from 'remotion';
import {Narracao, type Legendas} from './Narracao';
import type {Roteiro} from './Episodio';
import {JaVou1} from './javou/Capitulo1';
import {AFlorDaPele} from './javou/AFlorDaPele';
import {OTroco} from './javou/OTroco';
import {OGrito} from './ogrito/OGrito';

const FPS = 30;

export const Root = () => (
  <>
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
    <Composition
      id="OGrito"
      component={OGrito}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={FPS}
      defaultProps={{duracao: 1, telas: [], cenas: []} as Roteiro}
      calculateMetadata={({props}) => ({
        durationInFrames: Math.max(1, Math.ceil((props.duracao + 1) * FPS)),
      })}
    />
    <Composition
      id="JaVou1"
      component={JaVou1}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={FPS}
      defaultProps={{duracao: 1, telas: [], cenas: []} as Roteiro}
      calculateMetadata={({props}) => ({
        durationInFrames: Math.max(1, Math.ceil((props.duracao + 2.9) * FPS)),
      })}
    />
    <Composition
      id="OTroco"
      component={OTroco}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={FPS}
      defaultProps={{duracao: 1, telas: [], cenas: []} as Roteiro}
      calculateMetadata={({props}) => ({
        durationInFrames: Math.max(1, Math.ceil((props.duracao + 0.5) * FPS)),
      })}
    />
    <Composition
      id="AFlorDaPele"
      component={AFlorDaPele}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={FPS}
      defaultProps={{duracao: 1, telas: [], cenas: []} as Roteiro}
      calculateMetadata={({props}) => ({
        durationInFrames: Math.max(1, Math.ceil((props.duracao + 1.2) * FPS)),
      })}
    />
  </>
);
