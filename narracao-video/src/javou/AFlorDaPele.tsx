import type {ReactNode} from 'react';
import {interpolate} from 'remotion';
import {AMARELO, Balao, Bolinha, CORAL, Dino, Fogo, Grito, Meia, Pessoa, Tenis} from '../Desenhos';
import {CHAO, Coracao, Em, Episodio, rampa, salto, Texto, type CenaProps, type Quadro, type Roteiro} from '../Episodio';
import {Casarao, Coqueiro, Pedras, Rua} from './Salvador';

type P = Omit<Parameters<typeof Pessoa>[0], 'tipo'>;
const fala = (t: number, de: number, ate: number) => (t >= de && t < ate && Math.sin(t * 20) > -0.1 ? 'aberta' : undefined);

// ---------- elenco ----------
const Claudia = (p: P) => <Pessoa tipo="mae" {...p} />;
const BRANCO = [<Tenis key="a" cor="#fff" />, <Tenis key="b" cor="#fff" />] as P['pes'];
const Tecnica = ({x = 0, ...p}: P & {x?: number}) => (
  <g transform={`translate(${x} 0)`}>
    <Pessoa tipo="mae" pes={BRANCO} visual={{camisa: '#F4FAFB', calca: '#D5E6EA'}} {...p} />
    {!p.ajoelhar && (
      <g>
        <path d="M-30 -646 L0 -560 L30 -646" stroke="#3A9BA5" strokeWidth={7} fill="none" />
        <rect x={-26} y={-562} width={52} height={66} rx={8} fill="#3A9BA5" /><circle cy={-540} r={10} fill="#B06F45" /><rect x={-16} y={-522} width={32} height={6} fill="#fff" /><rect x={-16} y={-510} width={22} height={6} fill="#fff" />
      </g>
    )}
  </g>
);
const Thales = (p: P) => <Pessoa tipo="thales" {...p} />;
const PIJAMA: P = {t: 0, visual: {camisa: '#8FD3E8', calca: '#4F86B5'}, pes: [<Meia key="a" />, <Meia key="b" dedo />]};
const Doente = (p: P) => <Pessoa tipo="thales" bolinhas={14} {...PIJAMA} {...p} />;
const Moca = (p: P) => <Pessoa tipo="mae" {...p} visual={{pele: '#8A5636', sombra: '#6F4329', camisa: '#B892E0', calca: '#33415C', cabelo: 'coque'}} />;

/** Sentada no sofá; origem no chão. */
const Sentada = (p: P) => (
  <g>
    <clipPath id="tronco"><rect x={-600} y={-1400} width={1200} height={1022} /></clipPath>
    <g transform="translate(0 130)"><g clipPath="url(#tronco)"><Pessoa tipo="mae" maoE={[-104, -420]} maoD={[104, -420]} {...p} /></g></g>
    {[-1, 1].map((l) => (
      <g key={l}>
        <path d={`M${l * 62} -150 V-40`} stroke="#2A3650" strokeWidth={58} strokeLinecap="round" />
        <rect x={l * 58 - 46} y={-268} width={92} height={140} rx={44} fill="#3F5174" />
        <Em x={l * 62} y={0}><g transform={`scale(${l * 0.95} 0.95)`}><Tenis cor="#7B2D3B" /></g></Em>
      </g>
    ))}
  </g>
);

// ---------- objetos ----------
const Fundo = ({cor, o = 1}: {cor: string; o?: number}) => <rect x={-300} y={-300} width={1700} height={CHAO + 700} fill={cor} opacity={o} />;
const Camera = ({z, x, y, children}: {z: number; x: number; y: number; children: ReactNode}) => (
  <g transform={`translate(540 640) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
);

const Sala = ({cor = '#F3D9A4', children}: {cor?: string; children?: ReactNode}) => (
  <>
    <Fundo cor={cor} /><rect x={-300} y={CHAO - 70} width={1700} height={600} fill="#B5714A" /><rect x={-300} y={CHAO - 84} width={1700} height={18} fill="#fff" />
    <Em x={150} y={250}><rect x={-95} y={-75} width={190} height={150} rx={10} fill="#8A5A2B" /><rect x={-80} y={-60} width={160} height={120} fill="#9ADCF0" /><path d="M-80 60 L-20 -10 L20 30 L50 0 L80 40 V60 Z" fill="#3B7D4C" /></Em>
    {children}
  </>
);

const Sofa = ({mancha = 0}: {mancha?: number}) => (
  <g>
    <rect x={-430} y={-500} width={860} height={360} rx={60} fill="#C8553D" /><path d="M0 -480 V-240" stroke="#A94430" strokeWidth={8} />
    <rect x={-400} y={-250} width={800} height={200} rx={36} fill="#DB6B52" /><path d="M0 -244 V-60" stroke="#A94430" strokeWidth={8} />
    <rect x={-490} y={-360} width={120} height={330} rx={54} fill="#B94A34" /><rect x={370} y={-360} width={120} height={330} rx={54} fill="#B94A34" />
    <path d="M-400 -40 V0 M400 -40 V0" stroke="#5B3A1E" strokeWidth={30} strokeLinecap="round" />
    {mancha > 0 && <g fill="#FFC22E"><ellipse cx={0} cy={-236} rx={130 * mancha} ry={26 * mancha} /><rect x={-60} y={-236} width={34} height={130 * mancha} rx={17} /><rect x={10} y={-236} width={34} height={180 * mancha} rx={17} /></g>}
  </g>
);

const Tv = ({t}: {t: number}) => (
  <g>
    <path d="M-20 -410 L-120 -540 M20 -410 L120 -540" stroke="#5B6670" strokeWidth={10} strokeLinecap="round" />
    <rect x={-330} y={-420} width={660} height={420} rx={46} fill="#7A4B2A" /><rect x={-290} y={-380} width={470} height={340} rx={50} fill="#231815" />
    <clipPath id="tubo"><rect x={-275} y={-365} width={440} height={310} rx={44} /></clipPath>
    <g clipPath="url(#tubo)">
      <rect x={-280} y={-370} width={460} height={320} fill="#6EC6F0" /><circle cx={90} cy={-310} r={34} fill={AMARELO} />
      <path d={`M-300 -100 Q-180 -190 -60 -110 T200 -110 V0 H-300 Z`} fill="#3FA34D" />
      <Em x={-60 + Math.sin(t * 2) * 70} y={-80 - Math.abs(Math.sin(t * 6)) * 50} s={1.15}><Dino /></Em>
    </g>
    <circle cx={250} cy={-320} r={30} fill="#D9C3A0" /><circle cx={250} cy={-235} r={30} fill="#D9C3A0" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={215} y={-170 + i * 28} width={70} height={10} rx={5} fill="#4E2E18" />)}
  </g>
);

const Relogio = ({giro, h}: {giro: number; h?: number}) => (
  <g>
    <circle r={130} fill="#fff" stroke="#E5383B" strokeWidth={20} />
    {Array.from({length: 12}, (_, i) => <path key={i} d="M0 -104 V-88" stroke="#231815" strokeWidth={i % 3 ? 6 : 11} transform={`rotate(${i * 30})`} />)}
    <path d="M0 0 V-58" stroke="#231815" strokeWidth={15} strokeLinecap="round" transform={`rotate(${h ?? giro / 12})`} />
    <path d="M0 0 V-86" stroke="#231815" strokeWidth={10} strokeLinecap="round" transform={`rotate(${giro})`} /><circle r={12} fill="#E5383B" />
  </g>
);

const Vizinha = ({t, giro, rosto, duvida}: {t: number; giro: number; rosto: Partial<P>; duvida?: boolean}) => (
  <>
    <Fundo cor="#8FD19E" />
    {[90, 330, 570, 810, 1050].map((x) => <path key={x} d={`M${x} -100 V1300`} stroke="#7FC08F" strokeWidth={14} />)}
    <rect x={90} y={200} width={560} height={800} rx={20} fill="#fff" /><rect x={125} y={235} width={490} height={730} fill="#2B6777" />
    <clipPath id="jan"><rect x={125} y={100} width={490} height={865} /></clipPath>
    <g clipPath="url(#jan)"><Em x={370} y={1500} s={1.25}><Moca t={t} {...rosto} /></Em></g>
    <rect x={60} y={960} width={620} height={50} rx={12} fill="#fff" />
    <Em x={860} y={470} s={1.15} r={duvida ? Math.sin(t * 30) * 7 : 0}><Relogio giro={giro} /></Em>
    {duvida && <Em x={860} y={760}><Texto x={0} y={0} tam={150}>?</Texto></Em>}
  </>
);

const Quarto = ({children}: {children: ReactNode}) => (
  <>
    <Fundo cor="#CDE8EC" /><rect x={-300} y={CHAO - 70} width={1700} height={600} fill="#9FC4CB" /><rect x={-300} y={420} width={1700} height={24} fill="#3A9BA5" opacity={0.5} />
    <Em x={890} y={210}><rect x={-80} y={-80} width={160} height={160} rx={26} fill="#fff" /><path d="M0 -50 V50 M-50 0 H50" stroke="#E5383B" strokeWidth={34} /></Em>
    {children}
  </>
);

const Paciente = ({x, bigode}: {x: number; bigode?: boolean}) => (
  <Em x={x} y={CHAO}>
    <path d="M-200 -330 V0 M200 -240 V0" stroke="#8FA3AB" strokeWidth={18} /><rect x={-200} y={-220} width={400} height={70} rx={20} fill="#fff" />
    <Em x={-90} y={-270}><circle r={74} fill="#D9A074" /><path d="M-70 -20 Q-60 -80 0 -76 Q60 -80 70 -20 Q0 -56 -70 -20 Z" fill="#E8E8E8" /><path d="M-36 0 q12 -14 24 0 M12 0 q12 -14 24 0 M-22 34 Q0 54 22 34" stroke="#231815" strokeWidth={7} fill="none" strokeLinecap="round" />{bigode && <path d="M-26 24 Q0 10 26 24" stroke="#E8E8E8" strokeWidth={12} fill="none" strokeLinecap="round" />}</Em>
    <path d="M-10 -220 Q0 -300 90 -290 H180 Q205 -280 200 -200 H-10 Z" fill="#7DB7E8" />
  </Em>
);

const Onibus = ({n}: {n: string}) => (
  <g>
    <rect x={-400} y={-400} width={800} height={340} rx={44} fill="#1E88A8" /><rect x={-400} y={-170} width={800} height={40} fill={AMARELO} />
    {[-350, -170, 10, 190].map((x) => <rect key={x} x={x} y={-350} width={155} height={140} rx={16} fill="#CFEFF7" />)}
    <Texto x={300} y={-90} tam={48}>{n}</Texto>
    {[-240, 220].map((x) => <g key={x}><circle cx={x} cy={-50} r={62} fill="#231815" /><circle cx={x} cy={-50} r={26} fill="#C7D3DC" /></g>)}
  </g>
);

const Cachorro = ({t}: {t: number}) => (
  <g transform={`translate(0 ${-Math.abs(Math.sin(t * 9)) * 26})`}>
    <path d="M-90 -90 V0 M-40 -90 V0 M80 -90 V0" stroke="#A8693A" strokeWidth={26} strokeLinecap="round" />
    <path d="M-110 -130 Q-170 -190 -150 -230" stroke="#A8693A" strokeWidth={20} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t * 18) * 14} -110 -130)`} />
    <rect x={-120} y={-170} width={230} height={100} rx={48} fill="#C98A52" /><circle cx={120} cy={-200} r={68} fill="#C98A52" /><path d="M70 -250 Q40 -170 66 -140 Q100 -180 96 -250 Z" fill="#8A5A2B" />
    <circle cx={136} cy={-212} r={9} fill="#231815" /><circle cx={184} cy={-190} r={14} fill="#231815" /><path d="M150 -166 Q164 -120 178 -160 Z" fill="#FF7A8A" />
  </g>
);

const Bolo = () => (
  <g>
    <ellipse rx={140} ry={20} fill="#fff" /><rect x={-115} y={-90} width={230} height={90} rx={16} fill="#8A4B2A" /><path d="M-115 -80 Q-115 -110 -90 -110 H90 Q115 -110 115 -80 V-60 Q95 -30 75 -60 Q55 -30 35 -60 Q15 -20 -5 -60 Q-25 -30 -45 -60 Q-65 -30 -85 -60 Q-100 -40 -115 -60 Z" fill="#FF9EC4" />
    <rect x={-8} y={-165} width={16} height={56} fill="#7DB7E8" /><path d="M0 -206 Q20 -180 0 -166 Q-20 -180 0 -206 Z" fill={AMARELO} />
  </g>
);

const Copo = ({cheio = 1}: {cheio?: number}) => (
  <g><path d="M-44 -130 H44 L34 0 H-34 Z" fill="#fff" opacity={0.75} /><path d={`M${-34 - 7 * cheio} ${-6 - 104 * cheio} H${34 + 7 * cheio} L31 -6 H-31 Z`} fill="#FFC22E" /></g>
);
const Biscoito = () => (
  <g><circle r={62} fill="#D79B55" /><circle r={62} fill="none" stroke="#B97C39" strokeWidth={8} strokeDasharray="14 10" /><path d="M-36 -8 Q-30 -40 6 -36 Q42 -34 38 4 Q34 38 -4 36 Q-42 34 -36 -8 Z" fill="#C2334D" /><path d="M-14 -20 Q0 -28 14 -20" stroke="#F08A9A" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
);
const Jarra = () => (
  <g><path d="M50 -110 Q104 -110 96 -50 Q90 -20 50 -30" stroke="#fff" strokeWidth={14} fill="none" /><path d="M-60 -150 H60 L50 0 H-50 Z" fill="#fff" opacity={0.8} /><path d="M-56 -112 H56 L48 -8 H-48 Z" fill="#FFC22E" /></g>
);
const Flor = ({cor}: {cor: string}) => (
  <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-30} rx={20} ry={28} fill={cor} transform={`rotate(${a})`} />)}<circle r={17} fill={AMARELO} /></g>
);

const Mochila = ({children}: {children?: ReactNode}) => (
  <g>
    <path d="M-90 -470 Q0 -600 90 -470" stroke="#B3262B" strokeWidth={34} fill="none" /><rect x={-300} y={-500} width={600} height={620} rx={120} fill="#E5383B" />
    <path d="M-250 -240 Q-250 -430 0 -430 Q250 -430 250 -240 V30 Q250 70 200 70 H-200 Q-250 70 -250 30 Z" fill="#7E1A1F" />{children}
    <path d="M-250 -240 Q-250 -430 0 -430 Q250 -430 250 -240" stroke={AMARELO} strokeWidth={16} strokeDasharray="22 12" fill="none" />
  </g>
);

const NoSofa = ({t, ela, ele, mancha}: {t: number; ela?: Partial<P>; ele: Partial<P>; mancha?: number}) => (
  <Em x={540} y={CHAO + 20}>
    <Sofa mancha={mancha} />
    {ela && <Em x={-190} y={10}><Sentada t={t} {...ela} /></Em>}
    <Em x={190} y={-205}><Doente t={t} sentar={1} {...ele} /></Em>
  </Em>
);

// ---------- cenas ----------
// 0. A doença mais feliz.
const Doenca = ({t, em}: CenaProps) => {
  const d = em('doença') - 0.1;
  const n = Math.max(0, (t - d) / 0.045);
  return (
    <>
      <Fundo cor={t < d ? '#FFC93C' : '#FF9F6B'} />
      {Array.from({length: 16}, (_, i) => <path key={i} d="M0 0 L-90 -1500 H90 Z" fill="#fff" opacity={0.16} transform={`translate(540 760) rotate(${i * 22.5 + t * 14})`} />)}
      {Array.from({length: 22}, (_, i) => <rect key={i} x={(i * 197) % 1080} y={((i * 131 + t * 420) % 1300) - 60} width={22} height={34} rx={5} fill={['#E5383B', '#3A86FF', '#6CCB5F', '#fff'][i % 4]} transform={`rotate(${t * 200 + i * 40} ${(i * 197) % 1080} ${((i * 131 + t * 420) % 1300) - 60})`} />)}
      <Em x={540} y={CHAO + 250 - Math.abs(Math.sin(t * 6)) * 70} s={1.85}>
        <Doente t={t} bolinhas={Math.min(14, n)} boca="riso" sobrancelha={8} maoE={[-150, -500]} maoD={[150, -500]} />
      </Em>
      {t >= d && [[150, 300], [930, 260], [120, 720], [960, 700], [250, 130], [820, 100]].map(([x, y], i) => <Em key={x} x={x} y={y} s={salto(t, d + i * 0.05) * 3.4}><Bolinha /></Em>)}
    </>
  );
};

// 1. Sem tempo nem de adoecer.
const SemTempo = ({t, em}: CenaProps) => {
  const agenda = em('tempo') - 0.15;
  if (t < agenda) {
    const anda = t * 900;
    return (
      <>
        <circle cx={900} cy={150} r={60} fill={AMARELO} />
        {['#F28C9A', '#6FB7E9', '#F6C445', '#8FD19E', '#E9B0E0', '#F2A65A'].map((c, i) => <Casarao key={c} cor={c} l={270} a={720 + (i % 3) * 50} x={((i * 300 - anda) % 1800 + 1800) % 1800 - 320} />)}
        <Em x={((700 - anda) % 1900 + 1900) % 1900 - 300} y={1190} s={1.2}><Coqueiro /></Em><Pedras />
        {[420, 620, 860].map((y, i) => <path key={y} d={`M${40 + i * 40} ${y} h150`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />)}
        <Em x={540} y={CHAO} r={6}>
          <Tecnica t={t} passo={t * 22} olhar={[1, 0]} boca="reta" sobrancelha={12} maoE={[-170, -540]} maoD={[190, -560]} /><Em x={190} y={-520}><rect x={-60} y={0} width={120} height={90} rx={14} fill="#8A5A2B" /></Em>
        </Em>
      </>
    );
  }
  const risca = em('doente') - 0.05;
  return (
    <>
      <Fundo cor="#3A9BA5" />
      <Em x={540} y={600} r={-2} s={0.9 + salto(t, agenda) * 0.1}>
        <rect x={-420} y={-470} width={840} height={960} rx={30} fill="#FFF9E8" /><rect x={-420} y={-470} width={840} height={150} rx={30} fill="#E5383B" /><Texto x={0} y={-368} tam={68}>SEMANA DE MAINHA</Texto>
        {['seg  plantão', 'ter  plantão', 'qua  ficar doente', 'qui  plantão', 'sex  plantão'].map((x, i) => (
          <text key={x} x={-350} y={-200 + i * 145} fontFamily="Poppins" fontWeight={800} fontSize={66} fill={i === 2 ? '#3A9BA5' : '#231815'} xmlSpace="preserve">{x}</text>
        ))}
        {t >= risca && <><path d={`M-200 68 H${-200 + 570 * rampa(t, risca, 0.25)}`} stroke="#E5383B" strokeWidth={18} strokeLinecap="round" /><Em x={250} y={160} s={salto(t, risca + 0.25)} r={-9}><rect x={-150} y={-130} width={300} height={90} rx={16} fill="#E5383B" /><Texto x={0} y={-66} tam={56}>plantão</Texto></Em></>}
      </Em>
    </>
  );
};

// 2. A rotina.
const Rotina = ({t, em}: CenaProps) => {
  const doze = em('doze') - 0.1;
  const dois = em('dois') - 0.1;
  const feijao = em('feijão') - 0.3;
  if (t < doze) {
    return (<Quarto><Paciente x={800} /><Em x={330} y={CHAO}><Tecnica t={t} olhar={[0.6, 0.2]} boca="sorriso" maoD={[160, -500]} naMaoD={<g><rect x={-14} y={-90} width={28} height={80} rx={8} fill="#fff" stroke="#3A9BA5" strokeWidth={6} /><path d="M0 -90 V-130" stroke="#8FA3AB" strokeWidth={6} /></g>} /></Em></Quarto>);
  }
  if (t < dois) {
    const k = rampa(t, doze, dois - doze);
    return (
      <>
        <Fundo cor={k < 0.5 ? '#F2A65A' : '#27335E'} /><Em x={540} y={440} s={2.4}><Relogio giro={k * 1440} h={k * 360} /></Em>
        <Em x={540} y={1130} s={1}><Texto x={0} y={0} tam={130}>{`${Math.max(1, Math.round(k * 12))} horas`}</Texto></Em>
      </>
    );
  }
  if (t < feijao) {
    const k = t - dois;
    const x = interpolate(k, [0, 0.4, 0.41, 0.8], [-300, 1500, -500, 540], {extrapolateRight: 'clamp'});
    return (
      <>
        <Fundo cor="#27335E" /><circle cx={860} cy={190} r={64} fill="#F3EFC8" /><rect x={-100} y={CHAO - 60} width={1280} height={300} fill="#3B4252" /><path d={`M-100 ${CHAO + 10} H1180`} stroke={AMARELO} strokeWidth={10} strokeDasharray="70 50" />
        <Em x={x} y={CHAO}>
          <Onibus n={k < 0.405 ? '1º' : '2º'} />
          <clipPath id="jo"><rect x={10} y={-350} width={155} height={140} rx={16} /></clipPath><g clipPath="url(#jo)"><Em x={88} y={190} s={0.62}><Tecnica t={t} olhosFechados boca="reta" /></Em></g>
        </Em>
        {k > 0.6 && [0, 1, 2].map((i) => <Em key={i} x={x + 150 + i * 50} y={720 - i * 70}><Texto x={0} y={0} tam={60 + i * 20}>z</Texto></Em>)}
      </>
    );
  }
  return (
    <>
      <Fundo cor="#F0DDB6" /><rect x={-100} y={150} width={420} height={230} rx={14} fill="#B5714A" /><rect x={790} y={150} width={420} height={230} rx={14} fill="#B5714A" />
      <Em x={540} y={CHAO + 40}><Tecnica t={t} olhar={[-0.3, 0.9]} boca="reta" sobrancelha={10} maoE={[-140, -500]} maoD={[70, -560 + Math.sin(t * 12) * 20]} /></Em>
      <rect x={-100} y={830} width={1280} height={500} fill="#fff" /><rect x={-100} y={830} width={1280} height={28} fill="#C7D3DC" />
      <Em x={560} y={835}><path d="M-190 -170 H190 L170 0 H-170 Z" fill="#5B6670" /><path d="M-190 -130 H-240 M190 -130 H240" stroke="#231815" strokeWidth={26} strokeLinecap="round" /><ellipse cy={-170} rx={190} ry={36} fill="#4A2A20" />{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-120 + i * 40} cy={-170 + (i % 2) * 14} rx={13} ry={8} fill="#7A4A34" />)}
        {[-160, -125, 160].map((x, i) => <path key={x} d={`M${x} -220 q22 -34 0 -70 q-22 -34 0 -66`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 5 + i)} strokeLinecap="round" />)}</Em>
    </>
  );
};

// 3. A veia.
const Veia = ({t, em}: CenaProps) => {
  const dela = em('dela') - 0.25;
  const testa = em('testa') - 0.15;
  if (t < dela) {
    const achou = em('veia') - 0.05;
    return (
      <>
        <Fundo cor="#CDE8EC" />
        <path d="M-100 760 H900" stroke="#D9A074" strokeWidth={230} strokeLinecap="round" /><path d="M-100 645 H120 V875 H-100 Z" fill="#7DB7E8" />
        {t >= achou && <path d="M200 760 Q330 700 450 760 T700 740 T900 770" stroke="#3E6FB5" strokeWidth={16 + Math.sin(t * 14) * 6} fill="none" strokeLinecap="round" />}
        {t >= achou && <Em x={450} y={760} s={salto(t, achou)}><circle r={92} fill="none" stroke="#E5383B" strokeWidth={16} /><path d="M0 -130 V-92 M0 92 V130 M-130 0 H-92 M92 0 H130" stroke="#E5383B" strokeWidth={16} strokeLinecap="round" /></Em>}
        {t >= achou && <Em x={450} y={420} s={salto(t, achou + 0.1)}><Balao texto="Achei." tamanho={76} /></Em>}
      </>
    );
  }
  const z = t < testa ? 2.1 : 2.5 + Math.sin(t * 16) * 0.03;
  return (
    <>
      <Fundo cor={t < testa ? '#F2A65A' : '#E5735A'} />
      <Em x={540} y={2280 + (z - 2.1) * 700} s={z}><Claudia t={t} pisca={false} veia={0.5 + 0.5 * Math.sin(t * 16)} olhar={t < testa ? [0, 0] : [0.5, -1]} boca="reta" sobrancelha={-18} /></Em>
      {t >= testa && [-60, -30, 0, 30].map((a) => <path key={a} d="M0 -170 V-235" stroke={AMARELO} strokeWidth={20} strokeLinecap="round" transform={`translate(670 320) rotate(${a + 30}) scale(${salto(t, testa)})`} />)}
    </>
  );
};

// 4. É só ovo.
const Mercado = ({t, em}: CenaProps) => {
  const so = em('é') - 0.1;
  const repita = em('repita') - 0.1;
  const ovo = em('ovo', 2) - 0.1;
  return (
    <Sala>
      <Em x={310} y={CHAO}><Claudia t={t} veia={0.3} olhar={[0.9, 0.7]} sobrancelha={-14} boca={fala(t, 0, ovo - 0.2) ?? 'reta'} maoD={[190, t >= repita ? -640 : -540 + Math.sin(t * 14) * 24]} /></Em>
      <Em x={780} y={CHAO}><Thales t={t} olhar={t < so ? [0.8, -0.8] : t < ovo ? [-0.7, -0.7] : [0.2, -0.4]} boca={fala(t, ovo, ovo + 0.4) ?? 'sorriso'} sobrancelha={6} /></Em>
      {t < so && <Em x={850} y={440} s={1}><path d="M-60 0 Q-100 -60 -20 -60 Q0 -110 50 -66 Q110 -60 70 0 Z" fill="#fff" /><Em x={0} y={-4} s={0.5}><Dino /></Em></Em>}
      {t >= so && t < repita && <Em x={640} y={190} s={salto(t, so)}><Balao texto="É só ovo." tamanho={74} cor={CORAL} ponta={[-190, 110]} /></Em>}
      {t >= repita && t < ovo && <Em x={620} y={190} s={salto(t, repita)}><Balao texto="Repita." tamanho={74} cor={CORAL} ponta={[-170, 110]} /></Em>}
      {t >= ovo && <Em x={760} y={480} s={salto(t, ovo)}><Balao texto="Ovo." tamanho={74} /></Em>}
    </Sala>
  );
};

// 5. O troco certo e o cachorro.
const Volta = ({t, em}: CenaProps) => {
  const troco = em('troco') - 0.15;
  const sacola = em('sacola') - 0.15;
  const cao = em('história') - 0.2;
  const sac = <g><path d="M-40 0 Q0 -90 40 0" stroke="#C7D3DC" strokeWidth={12} fill="none" /><path d="M-62 0 H62 L50 130 Q0 150 -50 130 Z" fill="#fff" opacity={0.92} />{t >= sacola && t < cao && <Texto x={0} y={90} tam={52} cor="#E5383B">0</Texto>}</g>;
  return (
    <>
      <Rua t={t} /><Pedras />
      <Em x={t < cao ? interpolate(t, [0, cao], [250, 420]) : 420} y={CHAO + 20} s={1.35}>
        <Thales t={t} passo={t < cao ? t * 10 : undefined} olhar={t < cao ? [0.7, -0.2] : [0.8, -0.9]} boca={t >= cao ? 'riso' : 'sorriso'} maoE={[-130, -250]} maoD={t >= cao ? [150, -420] : [130, -370]} naMaoD={t < cao && t >= troco ? <Em x={0} y={-50} s={salto(t, troco)}><circle r={36} fill={AMARELO} stroke="#D9A521" strokeWidth={8} /><Texto x={0} y={17} tam={46} cor="#8A5A2B">$</Texto></Em> : undefined} />
        <Em x={-130} y={-240}>{sac}</Em>
      </Em>
      {t >= cao && <Em x={740} y={340} s={salto(t, cao)}><circle cx={-170} cy={250} r={24} fill="#fff" /><circle cx={-130} cy={200} r={38} fill="#fff" /><ellipse rx={290} ry={215} fill="#fff" /><Em x={-15} y={120} s={1.05}><Cachorro t={t} /></Em></Em>}
    </>
  );
};

// 6. Que ovo?
const QueOvo = ({t, em}: CenaProps) => {
  const que = em('que') - 0.1;
  const grita = em('ô') - 0.05;
  const viz = em('vizinha') - 0.15;
  if (t >= viz) {
    const ac = em('acerta');
    const k = rampa(t, ac, 0.5);
    return <Vizinha t={t} giro={200 + k * 160} rosto={{olhar: [0.9, -0.2], boca: k > 0.9 ? 'sorriso' : 'reta', maoD: [120, -640]}} />;
  }
  const bravo = t >= grita;
  const k = bravo ? 5 + Math.exp(-(t - grita) * 3) * 18 : 0;
  return (
    <g transform={`translate(${Math.sin(t * 80) * k} ${Math.cos(t * 67) * k})`}>
      <Sala cor={bravo ? '#F2A08A' : undefined}>
        <Em x={310} y={CHAO}>{bravo && <Em x={0} y={-790}><Fogo t={t} /></Em>}<Claudia t={bravo ? 0 : t} pisca={false} veia={bravo ? 1 : 0.4} olhar={[0.9, 0.6]} sobrancelha={bravo ? -26 : -12} boca={bravo ? 'riso' : fala(t, 0, que) ?? 'reta'} maoE={bravo ? [-170, -720] : undefined} maoD={[180, bravo ? -700 : -470]} /></Em>
        <Em x={790} y={CHAO}><Thales t={t} pisca={false} olhar={bravo ? [0.7, 0.9] : [-0.6, -0.8]} boca={t < que ? 'sorriso' : 'aberta'} sobrancelha={14} maoE={[-125, -250]} /><Em x={-125} y={-240}><path d="M-40 0 Q0 -90 40 0" stroke="#C7D3DC" strokeWidth={12} fill="none" /><path d="M-62 0 H62 L50 130 Q0 150 -50 130 Z" fill="#fff" /></Em></Em>
        {!bravo && t < que && <Em x={650} y={180} s={salto(t, 0)}><Balao texto="Cadê o ovo?" tamanho={66} cor={CORAL} ponta={[-210, 110]} /></Em>}
        {!bravo && t >= que && <Em x={770} y={480} s={salto(t, que)}><Balao texto="Que ovo?" tamanho={66} /></Em>}
        {bravo && <Em x={730} y={300} s={salto(t, grita) * 0.72} r={-5}><Grito texto="LERDO!" /></Em>}
      </Sala>
    </g>
  );
};

// 7. O bolo.
const Aniversario = ({t, em}: CenaProps) => {
  const chegou = em('chegou');
  const solta = em('mesa') - 0.05;
  const cai = em('mais');
  const canto = em('cantaram') - 0.15;
  const festa = (
    <Sala cor="#F9D5E5">
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-40 + i * 130} 60 h110 l-55 90 Z`} fill={['#E5383B', '#3A86FF', AMARELO, '#6CCB5F'][i % 4]} />)}<path d="M-60 60 H1160" stroke="#fff" strokeWidth={8} />
      {[[960, 330, '#3A86FF'], [860, 270, '#E5383B']].map(([x, y, c]) => <g key={c}><path d={`M${x} ${y} q20 140 0 260`} stroke="#fff" strokeWidth={5} fill="none" /><ellipse cx={x} cy={y} rx={58} ry={72} fill={c as string} /></g>)}
    </Sala>
  );
  if (t >= canto) {
    const alto = (n: number) => Math.abs(Math.sin(t * 6 + n)) * -14;
    return (
      <>
        {festa}
        <Em x={150} y={CHAO + alto(0)} s={0.92}><Moca t={t} olhar={[0.7, 1]} boca={fala(t, 0, 99) ?? 'reta'} maoE={[-40, -500]} maoD={[30, -500]} /></Em>
        <Em x={400} y={CHAO + alto(1)} s={0.95}><Claudia t={t} veia={0.8} olhar={[0.4, 1]} boca="reta" sobrancelha={-10} maoE={[-40, -500]} maoD={[30, -500]} /></Em>
        <Em x={920} y={CHAO + alto(2)}><Pessoa tipo="menina" t={t} olhar={[-0.7, 1]} boca={fala(t, 0, 99) ?? 'reta'} /></Em>
        <Em x={680} y={CHAO}><Thales t={t} olhar={[-0.2, 1]} boca="reta" sobrancelha={18} /></Em>
        <Em x={545} y={CHAO}><ellipse rx={190} ry={30} fill="#FF9EC4" /><path d="M-130 0 Q-110 -70 -30 -58 Q30 -90 80 -46 Q130 -40 140 0 Z" fill="#8A4B2A" /><path d="M-70 -40 Q-40 -76 10 -60 Q50 -70 70 -40 Z" fill="#FF9EC4" /><g transform="translate(10 -60) rotate(24)"><rect x={-8} y={-56} width={16} height={56} fill="#7DB7E8" /><path d="M0 -96 Q20 -70 0 -56 Q-20 -70 0 -96 Z" fill={AMARELO} /></g></Em>
        {[0, 1, 2].map((i) => <Em key={i} x={190 + i * 330} y={330 - ((t * 60 + i * 40) % 110)} r={Math.sin(t * 5 + i) * 12}><path d="M0 0 V-90 L50 -104 V-14" stroke="#E5383B" strokeWidth={12} fill="none" /><ellipse cx={-14} cy={2} rx={20} ry={14} fill="#E5383B" /><ellipse cx={36} cy={-12} rx={20} ry={14} fill="#E5383B" /></Em>)}
      </>
    );
  }
  const x = interpolate(t, [0, solta - 0.3], [1010, 770], {extrapolateRight: 'clamp'});
  const q = rampa(t, solta, cai + 0.25 - solta);
  return (
    <>
      {festa}
      <Em x={190} y={CHAO}><rect x={-230} y={-340} width={420} height={40} rx={12} fill="#fff" /><path d="M-230 -310 H190 V-230 Q150 -200 110 -230 Q70 -200 30 -230 Q-10 -200 -50 -230 Q-90 -200 -130 -230 Q-180 -200 -230 -230 Z" fill="#7DB7E8" /><path d="M140 -240 V0" stroke="#8A5A2B" strokeWidth={26} strokeLinecap="round" /></Em>
      <Em x={x} y={CHAO}><Thales t={t} passo={t < solta - 0.3 ? t * 10 : undefined} olhar={t < solta ? [-0.8, t < chegou ? 0 : -0.4] : [-0.8, 1]} boca={t < solta ? 'sorriso' : t < cai ? 'sorriso' : 'aberta'} sobrancelha={t < cai ? 6 : 20} maoE={[-190, -330]} maoD={[-90, -300]} /></Em>
      <Em x={x - 230} y={CHAO - 330 + q * q * 300} r={-q * 38}><Bolo /></Em>
    </>
  );
};

// 8. A cabeça na frente, as mãos atrás.
const Cabeca = ({t, em}: CenaProps) => {
  const corre = em('cabeça') - 0.2;
  const maos = em('mãos') - 0.25;
  if (t < corre) {
    return (<><Fundo cor="#3E7C8A" /><Em x={540} y={1960} s={2.4}><Thales t={t} pisca={false} olhar={[t < em('não') ? 0 : -0.3, 0.2]} boca="sorriso" sobrancelha={18} /></Em></>);
  }
  const x = interpolate(t, [corre, maos, em('trás') + 0.6], [250, 760, 850]);
  const mao = (dx: number, dy: number, i: number) => (
    <Em x={interpolate(t, [maos, em('trás') + 0.4], [-150, 270], {extrapolateRight: 'clamp'}) + dx} y={900 + dy - Math.abs(Math.sin(t * 7 + i)) * 40} r={Math.sin(t * 9 + i) * 16} s={1.5}>
      <circle r={46} fill="#B06F45" />{[-34, -12, 10, 32].map((a) => <path key={a} d="M0 -30 V-74" stroke="#B06F45" strokeWidth={20} strokeLinecap="round" transform={`rotate(${a})`} />)}<path d="M36 -6 L62 -26" stroke="#B06F45" strokeWidth={20} strokeLinecap="round" />
    </Em>
  );
  return (
    <>
      <Rua t={t} /><Pedras />
      <clipPath id="cab"><circle cy={-490} r={148} /></clipPath>
      <Em x={x} y={CHAO - Math.abs(Math.sin(t * 13)) * 40}>
        {[-1, 1].map((l) => <g key={l} transform={`rotate(${Math.sin(t * 16) * 42 * l} 0 -230)`}><path d="M0 -240 V-30" stroke="#B06F45" strokeWidth={34} strokeLinecap="round" /><Tenis cor={l < 0 ? '#E5383B' : '#3A86FF'} /></g>)}
        <Em x={0} y={320} s={1.15}><g clipPath="url(#cab)"><Thales t={t} olhar={[1, -0.2]} boca="riso" /></g></Em>
      </Em>
      {[380, 500, 620].map((y, i) => <path key={y} d={`M${x - 330 - i * 30} ${y + 260} h130`} stroke="#fff" strokeWidth={14} strokeLinecap="round" />)}
      {t >= maos && <>{mao(0, 0, 0)}{mao(-130, 130, 2)}<Em x={300} y={640} s={salto(t, maos + 0.3)}><Balao texto="Peraí!" tamanho={60} /></Em></>}
    </>
  );
};

// 9. À flor da pele, em flor.
const PeleEmFlor = ({t, em}: CenaProps) => {
  const segunda = em('até') - 0.15;
  const quem = em('quem') - 0.2;
  const flor = em('flor', 2) - 0.1;
  if (t < segunda) {
    const f = em('flor') - 0.1;
    return (
      <>
        <Fundo cor="#E58F65" />
        <Em x={540 + Math.sin(t * 60) * 4} y={CHAO + 420} s={1.5}><Claudia t={0} pisca={false} veia={1} olhar={[Math.sin(t * 5), 0]} boca="reta" sobrancelha={-16} maoE={[-150, -560]} maoD={[150, -560]} /></Em>
        {t >= f && Array.from({length: 10}, (_, i) => <path key={i} d="M0 -330 l18 -34 l-28 -8 l20 -40" stroke={AMARELO} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(540 470) rotate(${-120 + i * 27}) scale(${salto(t, f) * (0.95 + 0.1 * Math.sin(t * 30 + i))})`} />)}
      </>
    );
  }
  if (t < quem) {
    return (<><Fundo cor="#FFE3B0" /><Em x={540} y={600} s={salto(t, segunda)} r={-4}><rect x={-300} y={-330} width={600} height={660} rx={40} fill="#fff" /><rect x={-300} y={-330} width={600} height={170} rx={40} fill="#E5383B" /><Texto x={0} y={-215} tam={80}>SEGUNDA</Texto><Em x={0} y={90} s={1.6}><circle r={76} fill={AMARELO} />{Array.from({length: 8}, (_, i) => <path key={i} d="M0 -98 V-128" stroke={AMARELO} strokeWidth={16} strokeLinecap="round" transform={`rotate(${i * 45 + t * 30})`} />)}</Em></Em></>);
  }
  const CORES = ['#FF9EC4', '#E5383B', '#FF7A66', '#B892E0'];
  const voce = em('você') - 0.1;
  return (
    <>
      <Fundo cor="#8FD19E" />
      {t >= flor && [[120, 220], [330, 110], [760, 120], [960, 250], [90, 560], [990, 590], [130, 900], [950, 900]].map(([x, y], i) => <Em key={x * y} x={x} y={y} r={t * 20 + i * 30} s={salto(t, flor + i * 0.05) * 1.7}><Flor cor={CORES[i % 4]} /></Em>)}
      <Em x={540} y={1960} s={2.4}><Doente t={t} pisca={false} bolinhas={Math.max(0, Math.min(14, (t - flor) / 0.05))} olhar={t < flor ? [0, 0] : t < voce ? [0, 1] : [0, 0]} boca={t < flor ? 'reta' : t < voce ? 'aberta' : 'riso'} olhosFechados={t < quem + 0.35} sobrancelha={12} /></Em>
    </>
  );
};

// 10. Cinquenta e três.
const Contagem = ({t, em}: CenaProps) => {
  const conta = em('cinquenta') - 0.1;
  const tres = em('bolinhas') + 0.35;
  const duas = em('você') - 0.1;
  const perdeu = em('perdeu') - 0.1;
  const n = t < conta ? 1 : t < duas ? Math.min(53, Math.round(1 + ((t - conta) / (tres - conta)) * 52)) : t < perdeu ? Math.round(1 + ((t - duas) / (perdeu - duas)) * 30) : 0;
  return (
    <>
      <Fundo cor="#FFD98A" />
      <Em x={540} y={CHAO + 330} s={2}><Doente t={t} pisca={false} olhar={t < perdeu ? [Math.sin(t * 7) * 0.9, 1] : [0.8, -1]} boca={t < perdeu ? fala(t, conta, perdeu) ?? 'sorriso' : 'segura'} sobrancelha={t < perdeu ? 0 : 18} maoD={t < perdeu ? [60 + Math.sin(t * 9) * 46, -250 + Math.cos(t * 7) * 30] : [96, -330]} /></Em>
      <Em x={820} y={190} s={0.85 + salto(t, t < duas ? conta : duas) * 0.15}><circle r={150} fill="#E5484D" /><Texto x={0} y={50} tam={150}>{n ? String(n) : '??'}</Texto></Em>
      {t >= duas && t < perdeu && <Em x={270} y={190} s={salto(t, duas)}><Balao texto="de novo..." tamanho={62} /></Em>}
      {t >= perdeu && <Em x={300} y={190} s={salto(t, perdeu)}><Balao texto="onde eu tava?" tamanho={58} /></Em>}
    </>
  );
};

// 11. Sem escola.
const SemEscola = ({t, em}: CenaProps) => {
  const tv = em('desenho') - 0.15;
  const mae = em('mainha') - 0.3;
  if (t < tv) {
    const x = em('escola') + 0.05;
    return (<><Rua t={t} />{t >= x && <Em x={540} y={560} s={salto(t, x)}><path d="M-260 -260 L260 260 M260 -260 L-260 260" stroke="#E5383B" strokeWidth={70} strokeLinecap="round" /></Em>}</>);
  }
  if (t < mae) {
    return (<Sala><Em x={540} y={CHAO - 60} s={1.45 + (t - tv) * 0.04}><Tv t={t} /></Em></Sala>);
  }
  const k = rampa(t, mae, 0.5);
  return (
    <Sala>
      <Em x={130 - (1 - k) * 420} y={CHAO - 10}><Claudia t={t} passo={k < 1 ? t * 10 : undefined} olhar={[0.9, 0.2]} boca="sorriso" /></Em>
      <Em x={60} y={0}><NoSofa t={t} ele={{olhar: [-0.9, -0.3], boca: 'riso', maoE: [-120, -330], maoD: [120, -330]}} /></Em>
    </Sala>
  );
};

// 12. A mão na testa.
const MaoNaTesta = ({t, em}: CenaProps) => {
  const ta = em('tá') - 0.1;
  const olhou = em('você') - 0.1;
  const tras = em('trás') - 0.2;
  const quem = em('quem') - 0.1;
  if (t >= olhou) {
    return (
      <Sala>
        {t >= tras && <Em x={240} y={CHAO - 90} s={1.5 * salto(t, tras)}><path d="M-60 0 L-44 -100 H44 L60 0 Z" fill="#B5533C" />{[-50, -25, 0, 25, 50].map((a) => <path key={a} d="M0 -100 Q-30 -220 0 -300 Q30 -220 0 -100 Z" fill="#2E8B57" transform={`rotate(${a} 0 -100)`} />)}</Em>}
        <Em x={690} y={1880} s={2.1}><Doente t={t} pisca={false} olhar={t < tras ? [0.6, -0.4] : t < quem ? [-1, 0.2] : [-1, 0.2]} boca="aberta" sobrancelha={16} /></Em>
        {t >= quem && <Em x={250} y={210} s={salto(t, quem)}><Balao texto="É comigo?" tamanho={66} ponta={[210, 100]} /></Em>}
      </Sala>
    );
  }
  const k = rampa(t, em('botou') - 0.1, 0.45);
  return (
    <Sala>
      <Camera z={1.35} x={570} y={CHAO - 370}>
        <Em x={560} y={CHAO + 20}><Sofa /></Em>
        <Em x={750} y={CHAO - 185}><Doente t={t} sentar={1} olhar={[-0.8, -0.3]} boca="reta" sobrancelha={12} /></Em>
        <Em x={350} y={CHAO}><Claudia t={t} ajoelhar={1} olhar={[0.9, 0]} boca={fala(t, ta, em('amor') + 0.4) ?? 'sorriso'} sobrancelha={14} maoD={[126 + k * 230, -170 - k * 440]} /></Em>
        {k > 0.9 && <Em x={350} y={CHAO}><circle cx={356} cy={-610} r={27} fill="#B06F45" /></Em>}
      </Camera>
      {t >= ta && <Em x={560} y={130} s={salto(t, ta)}><Balao texto="Tá coçando, meu amor?" tamanho={56} cor="#FFD6E0" ponta={[-240, 110]} /></Em>}
    </Sala>
  );
};

// 13. A voz do plantão.
const Bateria = ({k}: {k: number}) => (
  <g><Texto x={0} y={-66} tam={46} cor="#231815">VOZ DOCE</Texto><rect x={-190} y={-44} width={380} height={110} rx={24} fill="#231815" /><rect x={192} y={-14} width={22} height={50} rx={8} fill="#231815" /><rect x={-174} y={-28} width={348 * Math.max(0, k)} height={78} rx={14} fill={k > 0.5 ? '#6CCB5F' : k > 0.2 ? AMARELO : '#E5383B'} /></g>
);
const VozDoPlantao = ({t, em}: CenaProps) => {
  const gasta = em('gastava');
  const casa = em('quando') - 0.15;
  if (t < casa) {
    return (
      <Quarto>
        <Paciente x={250} bigode /><Paciente x={870} />
        <Em x={550} y={CHAO + 10}><Tecnica t={t} olhar={[Math.sin(t * 2.4) * 0.9, 0.5]} boca={fala(t, 0, casa) ?? 'sorriso'} sobrancelha={12} maoE={[-190, -330]} maoD={[190, -330]} /></Em>
        {[0, 1, 2, 3, 4, 5].map((i) => {const q = (t * 0.7 + i / 6) % 1; const l = i % 2 ? 1 : -1; return <Em key={i} x={550 + l * (110 + q * 240)} y={600 + q * 220} s={1.1 * (1 - q * 0.4)} o={1 - q * 0.7}><Coracao cor="#FF7A9A" /></Em>;})}
        <Em x={420} y={160}><Bateria k={1 - rampa(t, gasta, casa - gasta) * 0.86} /></Em>
      </Quarto>
    );
  }
  const fim = em('acabado') - 0.1;
  return (
    <>
      <Fundo cor="#4B587F" /><rect x={-100} y={CHAO - 50} width={1280} height={300} fill="#5A3B2A" /><rect x={300} y={230} width={480} height={920} rx={14} fill="#1D2447" /><circle cx={680} cy={360} r={40} fill="#F3EFC8" />
      <Em x={540} y={CHAO}><Tecnica t={t} pisca={false} olhar={[0, 0.8]} boca="reta" sobrancelha={18} maoD={[150, -430]} /><Em x={150} y={-420}><path d="M-40 0 Q0 -70 40 0" stroke="#5B3A1E" strokeWidth={10} fill="none" /><rect x={-60} y={0} width={120} height={90} rx={14} fill="#8A5A2B" /></Em></Em>
      <Em x={540} y={170}><rect x={-230} y={-130} width={470} height={220} rx={30} fill="#fff" /><Bateria k={0.14 * (1 - rampa(t, fim - 0.3, 0.3))} /></Em>
      {t >= fim && <Em x={540} y={192} s={salto(t, fim)}><Texto x={0} y={14} tam={56}>0%</Texto></Em>}
    </>
  );
};

// 14. O lanche e o suco.
const Lanche = ({t, em}: CenaProps) => {
  const bis = em('biscoito') - 0.25;
  const voce = em('e') - 0.1;
  const cai = em('derrubou') - 0.05;
  if (t < voce) {
    return (
      <>
        <Fundo cor="#FFE3B0" /><rect x={-100} y={880} width={1280} height={500} fill="#C98A52" />
        <Em x={300} y={930} s={salto(t, 0.05) * 3.4}><Copo /></Em>
        {t >= bis && <Em x={740} y={860} s={salto(t, bis)}><ellipse rx={270} ry={70} fill="#fff" /><ellipse rx={200} ry={46} fill="#E3EDF2" /><Em x={-110} y={-60} s={1.7}><Biscoito /></Em><Em x={110} y={-60} s={1.7}><Biscoito /></Em><Em x={0} y={-150} s={1.7}><Biscoito /></Em></Em>}
        <Em x={300} y={330} s={salto(t, 0.2) * 1.5}><circle r={84} fill="#E9A92B" /><circle r={64} fill="#FFD23F" />{Array.from({length: 8}, (_, i) => <ellipse key={i} cy={-36} rx={8} ry={13} fill="#231815" transform={`rotate(${i * 45})`} />)}</Em>
        {t >= bis && <Em x={760} y={330} s={salto(t, bis + 0.2) * 1.5}><circle r={84} fill="#8FC75A" /><circle r={68} fill="#F0647A" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={Math.cos(i * 0.7) * 34} cy={Math.sin(i * 0.7) * 34} r={6} fill="#F6E3B4" />)}</Em>}
      </>
    );
  }
  const k = rampa(t, cai, 0.4);
  const mancha = rampa(t, cai + 0.35, 0.7);
  return (
    <Sala>
      <Camera z={1.25} x={600} y={CHAO - 420}>
        <NoSofa t={t} mancha={mancha} ele={{pisca: false, olhar: t < cai ? [0.4, -0.2] : [-0.9, 1], boca: t < cai ? 'riso' : 'aberta', sobrancelha: t < cai ? 6 : 22, maoE: t < cai ? [-150, -250] : [-140, -200], maoD: [100, -230]}} />
        <Em x={540 + 190 + 100} y={CHAO - 185 - 250} s={0.75}><Biscoito /></Em>
        <Em x={580 - k * 60} y={CHAO - 420 + k * 210 - Math.sin(k * Math.PI) * 90} r={-k * 105}><Copo cheio={1 - k} /></Em>
        {k > 0 && mancha < 1 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={560 - i * 34 * k} cy={CHAO - 460 + k * k * 260 - (i % 2) * 40} r={16 - i} fill="#FFC22E" />)}
      </Camera>
    </Sala>
  );
};

// 15. O grito que não veio.
const SemGrito = ({t, em}: CenaProps) => {
  const olho = em('você') - 0.1;
  const foi = em('foi') - 0.25;
  const viz = em('vizinha', 2) - 0.15;
  if (t < olho) {
    return <Vizinha t={t} giro={180 + t * 20} rosto={{pisca: false, olhar: [0.9, 0], boca: 'aberta', sobrancelha: 14, maoD: [140, -640]}} />;
  }
  if (t < foi) {
    return (<><Fundo cor="#2F4B73" /><Em x={540 + Math.sin(t * 50) * 4} y={1980 + rampa(t, olho, 0.4) * 60} s={2.5}><Doente t={0} olhosFechados boca="segura" sobrancelha={24} maoE={[-86, -330]} maoD={[86, -330]} /></Em></>);
  }
  if (t < viz) {
    const tem = em('tem') - 0.1;
    return (
      <Sala>
        <Em x={620} y={CHAO + 20}><Sofa mancha={1} /><Em x={190} y={-205}><Doente t={t} pisca={false} sentar={1} olhar={[-0.9, -0.6]} boca="aberta" sobrancelha={18} /></Em></Em>
        <Em x={270} y={CHAO}><Claudia t={t} olhar={[0.9, 0.5]} boca={fala(t, foi + 0.2, em('jarra') + 0.3) ?? 'sorriso'} sobrancelha={12} maoD={[180, -480]} naMaoD={<Em x={30} y={40}><Jarra /></Em>} /></Em>
        {t < tem ? <Em x={620} y={150} s={salto(t, foi + 0.15)}><Balao texto="Foi nada, meu filho." tamanho={58} cor="#FFD6E0" ponta={[-250, 120]} /></Em> : <Em x={620} y={150} s={salto(t, tem)}><Balao texto="Tem mais na jarra." tamanho={58} cor="#FFD6E0" ponta={[-250, 120]} /></Em>}
      </Sala>
    );
  }
  return <Vizinha t={t} duvida giro={200 + Math.sin(t * 3) * 180} rosto={{pisca: false, olhar: [0.9, -0.1], boca: 'reta', sobrancelha: 24, maoD: [100, -760]}} />;
};

// 16. Sentada.
const Sentou = ({t, em}: CenaProps) => {
  const senta = em('sentou') - 0.05;
  const nome = em('mainha', 2) - 0.1;
  const sentada = em('sentada') - 0.1;
  const q = salto(t, senta);
  return (
    <Sala>
      {t >= sentada && Array.from({length: 14}, (_, i) => <path key={i} d="M0 0 L-70 -1100 H70 Z" fill="#fff" opacity={0.32} transform={`translate(350 620) rotate(${i * 25.7 + t * 16})`} />)}
      <Camera z={t < nome ? 1 : 1 + rampa(t, nome, 0.6) * 0.22} x={t < nome ? 540 : 540 - rampa(t, nome, 0.6) * 70} y={t < nome ? 640 : 640 + rampa(t, nome, 0.6) * 90}>
        <Em x={540} y={CHAO + 20}>
          <Sofa mancha={1} />
          <Em x={190} y={-205}><Doente t={t} pisca={false} sentar={1} olhar={[-0.9, -0.5]} boca={t < nome ? 'reta' : 'aberta'} sobrancelha={16} /></Em>
          {t < senta ? <Em x={-190} y={-10}><Claudia t={t} olhar={[0.6, 0.6]} boca="sorriso" /></Em> : <Em x={-190} y={10 - (1 - q) * 110}><Sentada t={t} olhar={[0.3, 0]} olhosFechados={t >= sentada} boca="sorriso" sobrancelha={8} /></Em>}
        </Em>
      </Camera>
      {t >= sentada && [[110, 330], [610, 280], [640, 540]].map(([x, y], i) => <Em key={x} x={x} y={y} s={salto(t, sentada + i * 0.08) * (1.1 + 0.2 * Math.sin(t * 8 + i))}><path d="M0 -50 L14 -14 L50 0 L14 14 L0 50 L-14 14 L-50 0 L-14 -14 Z" fill={AMARELO} /></Em>)}
    </Sala>
  );
};

// 17. Que pena.
const QuePena = ({t, em}: CenaProps) => {
  const da = em('dá', 2) - 0.1;
  const pena = em('que') - 0.15;
  const ela = em('ela') - 0.2;
  const mas = em('mas') - 0.1;
  if (t < pena) {
    return (
      <Sala>
        <NoSofa t={t} mancha={1} ela={{olhar: t < da ? [0.8, 0.4] : [0.7, 0.3], boca: fala(t, da, da + 1.4) ?? 'sorriso', sobrancelha: 8}} ele={{olhar: [-0.9, -0.5], boca: fala(t, 0, em('vezes') + 0.4) ?? 'reta', sobrancelha: 12}} />
        {t < da ? <Em x={630} y={330} s={salto(t, em('catapora') - 0.1)}><Balao texto="Catapora dá duas vezes?" tamanho={52} ponta={[110, 90]} /></Em> : <Em x={540} y={170} s={salto(t, da)}><Balao texto="Dá não, graças a Deus." tamanho={54} cor="#FFD6E0" ponta={[-170, 110]} /></Em>}
      </Sala>
    );
  }
  if (t < ela) {
    return (<><Fundo cor="#4A6A80" /><Em x={540} y={1960} s={2.4 + (t - pena) * 0.06}><Doente t={t} pisca={false} marejado olhar={[0, 0.9]} boca={fala(t, pena + 0.1, pena + 0.6) ?? 'triste'} sobrancelha={24} /></Em></>);
  }
  const luz = 0.5 + 0.5 * Math.sin(t * 9) * Math.sin(t * 5.3);
  return (
    <>
      <Fundo cor="#34406B" /><rect x={-300} y={-300} width={1700} height={1700} fill="#7FD1F5" opacity={0.08 + luz * 0.16} />
      {t < mas ? (
        <><rect x={-300} y={CHAO - 160} width={1700} height={500} fill="#222B4A" /><Em x={540} y={CHAO - 160} s={1.3}><Tv t={t} /></Em>{[[330, 1190, 1.25], [740, 1240, 1.1]].map(([x, y, q]) => <Em key={x} x={x} y={y} s={q}>{Array.from({length: 11}, (_, i) => <circle key={i} cx={Math.cos(Math.PI * (1 + i / 10)) * 90} cy={Math.sin(Math.PI * (1 + i / 10)) * 90} r={44} fill="#17100E" />)}<circle r={100} fill="#17100E" /></Em>)}</>
      ) : null}
      {t >= mas && (
        <Em x={540} y={2200 + 90} s={2.2 + (t - mas) * 0.05}>
          <Claudia t={t} pisca={false} marejado olhar={[0, 0.1]} boca="reta" sobrancelha={24} />
          {[-1, 1].map((l) => <rect key={l} x={l * 38 - 9} y={-778} width={9} height={7} rx={2} fill="#7FD1F5" opacity={luz} />)}
          <path d={`M-52 ${-742 + rampa(t, mas + 0.5, 1.2) * 70} q-14 24 0 34 q14 -10 0 -34`} fill="#7FD1F5" opacity={rampa(t, mas + 0.4, 0.2)} />
        </Em>
      )}
    </>
  );
};

// 18. Segurando as casquinhas.
const Casquinhas = ({t, em}: CenaProps) => {
  const voce = em('você') - 0.2;
  const nunca = em('nunca') - 0.2;
  const resta = interpolate(t, [em('começaram'), voce + 0.6, nunca], [14, 7, 4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cola = t >= nunca;
  return (
    <>
      <Fundo cor={cola ? '#F2A65A' : '#FFE3B0'} />
      <Em x={540} y={cola ? 1960 : CHAO + 400} s={cola ? 2.4 : 2}>
        <Doente t={t} pisca={false} bolinhas={Math.max(resta, 4)} marejado={cola} olhar={cola ? [Math.sin(t * 5) * 0.8, 0.6] : [Math.sin(t * 4) * 0.7, 1]} boca={cola ? 'segura' : 'aberta'} sobrancelha={20} maoE={cola ? undefined : [-150, -240 + Math.sin(t * 8) * 40]} maoD={cola ? undefined : [150, -240 + Math.cos(t * 8) * 40]} />
        {cola && [[-86, -462, 24], [88, -522, -30], [46, -404, 10], [-10, -546, 0]].map(([x, y, r], i) => <Em key={x} x={x} y={y} r={r} s={salto(t, nunca + 0.3 + i * 0.28)}><rect x={-38} y={-14} width={76} height={28} rx={14} fill="#F4C9A8" /><rect x={-12} y={-14} width={24} height={28} fill="#E8AF86" /></Em>)}
      </Em>
      {!cola && Array.from({length: 11}, (_, i) => {const q = t - em('casquinhas') - i * 0.27; return q > 0 && <Em key={i} x={310 + ((i * 137) % 460) + Math.sin(q * 6 + i) * 34} y={420 + q * 430} r={q * 160} s={1.8}><path d="M-12 -4 Q0 -16 13 -4 Q10 10 -4 10 Q-14 8 -12 -4 Z" fill="#A5402F" /></Em>;})}
    </>
  );
};

// 19. Acordou bom.
const AcordouBom = ({t, em}: CenaProps) => {
  const triste = em('que') - 0.1;
  const grito = em('thales') - 0.03;
  const ja = em('já') - 0.1;
  const viz = em('vizinha') - 0.2;
  if (t >= viz) {
    const k = rampa(t, em('acertou'), 0.4);
    return <Vizinha t={t} giro={200 + k * 160} rosto={{olhar: k > 0.9 ? [0, 0] : [0.9, -0.1], olhosFechados: k > 0.95, boca: k > 0.9 ? 'riso' : 'sorriso', maoD: [120, -640]}} />;
  }
  if (t < grito) {
    return (
      <>
        <Fundo cor="#8FCFE0" /><rect x={180} y={90} width={720} height={960} rx={60} fill="#8A5A2B" /><rect x={215} y={125} width={650} height={890} rx={44} fill="#DDF3FA" />
        <clipPath id="esp"><rect x={215} y={125} width={650} height={890} rx={44} /></clipPath>
        <g clipPath="url(#esp)"><Em x={540} y={1790} s={2.1}><Doente t={t} bolinhas={0} pisca={false} olhar={t < triste ? [0, 0] : [0, 0.8]} boca={t < triste ? 'reta' : 'triste'} sobrancelha={t < triste ? 4 : 24} maoE={[-70, -400]} maoD={[70, -400]} /></Em></g>
        <path d="M270 330 L420 180 M270 430 L520 180" stroke="#fff" strokeWidth={16} opacity={0.6} strokeLinecap="round" />
      </>
    );
  }
  const k = t < ja ? 5 + Math.exp(-(t - grito) * 3) * 16 : 0;
  return (
    <g transform={`translate(${Math.sin(t * 80) * k} ${Math.cos(t * 67) * k})`}>
      <Sala>
        <Em x={300} y={CHAO}>{t < ja && <Em x={0} y={-790}><Fogo t={t} /></Em>}<Tecnica t={t < ja ? 0 : t} pisca={false} veia={0.8} olhar={[0.9, 0.5]} sobrancelha={-22} boca={t < ja ? 'riso' : 'reta'} maoE={[-150, t < ja ? -700 : -400]} maoD={[190, -640]} naMaoD={<Em x={10} y={-50} s={0.45}><Relogio giro={-20} h={210} /></Em>} /></Em>
        <Em x={790} y={CHAO}><Thales t={t} mochila olhar={[0.5, 0.6]} boca={fala(t, ja, ja + 0.5) ?? 'reta'} sobrancelha={14} /></Em>
        {t < ja ? <Em x={730} y={270} s={salto(t, grito) * 0.72} r={-5}><Grito texto="THALES!" /></Em> : <Em x={780} y={470} s={salto(t, ja)}><Balao texto="Já vou." tamanho={66} /></Em>}
      </Sala>
    </g>
  );
};

// 20. O biscoito escondido.
const Escondido = ({t, em}: CenaProps) => {
  const bis = em('biscoito') - 0.2;
  const mae = em('mainha') - 0.2;
  if (t < mae) {
    const z = interpolate(t, [0, bis], [1.15, 1.5], {extrapolateRight: 'clamp'});
    return (
      <>
        <Fundo cor="#FFD98A" />
        <Em x={540} y={790} s={z}><Mochila>
          <Em x={-110} y={-90} r={-8}><rect x={-80} y={-230} width={160} height={250} rx={10} fill="#3A86FF" /><rect x={-54} y={-190} width={108} height={44} rx={8} fill="#fff" /></Em><Em x={150} y={-100} r={10}><rect x={-14} y={-200} width={28} height={200} fill={AMARELO} /><path d="M-14 -200 L0 -236 L14 -200 Z" fill="#F4C9A8" /></Em>
          {t >= bis && <Em x={10} y={-40} s={salto(t, bis)}><circle r={150} fill={AMARELO} opacity={0.35 + 0.15 * Math.sin(t * 6)} /><path d="M-110 -20 L-60 -96 L0 -60 L64 -98 L112 -16 L70 74 L-66 78 Z" fill="#fff" /><Em x={0} y={-6} s={0.95}><Biscoito /></Em><Em x={62} y={56} s={0.55}><Coracao cor="#E5383B" /></Em></Em>}
        </Mochila></Em>
      </>
    );
  }
  const k = rampa(t, em('botou') - 0.1, 0.5);
  return (
    <Sala cor="#8FA6C9">
      <Em x={400} y={CHAO}><Tecnica t={t} pisca={false} olhar={k < 1 ? [0.8, 0.8] : [-0.9, 0]} boca="sorriso" sobrancelha={10} maoD={[190 + k * 120, -480 + k * 130]} naMaoD={k < 1 ? <Em x={20} y={-30} s={0.8}><path d="M-80 -10 L-40 -70 L40 -72 L82 -8 L46 58 L-46 60 Z" fill="#fff" /><Biscoito /></Em> : undefined} /></Em>
      <Em x={770} y={CHAO - 40} s={0.62}><Mochila /></Em>
      {t >= em('escondido') && <Em x={690} y={250} s={salto(t, em('escondido'))}><Balao texto="shhh..." tamanho={70} ponta={[-190, 90]} /></Em>}
    </Sala>
  );
};

// 21. Na quinta.
const Migalhas = () => (
  <g><path d="M-74 -10 Q-60 -50 -20 -34 L-30 20 Q-70 30 -74 -10 Z" fill="#D79B55" /><path d="M4 -40 Q60 -60 74 -10 Q60 10 20 4 Z" fill="#D79B55" /><path d="M-16 20 Q20 6 56 26 Q40 60 -10 52 Z" fill="#D79B55" /><path d="M-40 -8 Q0 -30 40 -6 Q30 26 -10 24 Q-36 20 -40 -8 Z" fill="#C2334D" />{[[-90, 40], [84, 44], [-60, 60], [96, -30]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={9} fill="#D79B55" />)}</g>
);
const Quinta = ({t, em}: CenaProps) => {
  const todo = em('todo') - 0.15;
  const foi = em('foi') - 0.25;
  if (t >= todo && t < foi) {
    return (<><Fundo cor="#FFE3B0" /><Em x={540} y={680} s={2.6 * (0.9 + salto(t, todo) * 0.1)}><path d="M-150 -20 L-80 -110 L10 -80 L90 -112 L152 -14 L96 96 L-92 100 Z" fill="#fff" /><Migalhas /><Em x={96} y={74} s={0.6}><Coracao cor="#E5383B" /></Em></Em></>);
  }
  if (t < todo) {
    const q = em('quinta') - 0.15;
    return (
      <>
        <Rua t={t} /><Pedras />
        <Em x={540} y={CHAO + 20} s={1.4}><Thales t={t} sentar={1} pisca={false} olhar={[-0.4, 1]} boca={t < em('achou') ? 'reta' : 'aberta'} sobrancelha={12} maoE={[-150, -90]} maoD={[60, -110]} /><Em x={-190} y={-10} s={0.36}><Mochila /></Em></Em>
        {t >= q && <Em x={820} y={230} s={salto(t, q)} r={6}><rect x={-150} y={-110} width={300} height={230} rx={24} fill="#fff" /><rect x={-150} y={-110} width={300} height={80} rx={24} fill="#E5383B" /><Texto x={0} y={-50} tam={48}>QUINTA</Texto><Texto x={0} y={80} tam={90} cor="#231815">:)</Texto></Em>}
      </>
    );
  }
  const k = rampa(t, em('melhor'), 0.8);
  return (
    <>
      <Fundo cor="#F2A65A" />
      <Em x={540} y={1800 + k * 14} s={2}><Thales t={t} mochila olhosFechados boca={Math.sin(t * 12) > 0 ? 'sorriso' : 'reta'} sobrancelha={10} maoE={[-52, -350]} maoD={[52, -350]} /><Em x={0} y={-356} s={0.62}><Migalhas /></Em></Em>
      <Em x={540} y={290} s={salto(t, em('melhor')) * 0.5}>
        <rect x={-560} y={-440} width={1120} height={800} rx={200} fill="#fff" /><clipPath id="lemb"><rect x={-530} y={-410} width={1060} height={740} rx={176} /></clipPath>
        <g clipPath="url(#lemb)"><g transform="translate(-540 -810)"><Sala><NoSofa t={t} ela={{olhosFechados: true, boca: 'sorriso', maoD: [255, -560]}} ele={{olhosFechados: true, boca: 'riso'}} /></Sala></g></g>
      </Em>
      {t > em('vida') && <Em x={880} y={150} s={salto(t, em('vida')) * 1.5}><Coracao cor="#E5383B" /></Em>}
    </>
  );
};

const CASA = {fundo: '#F3D9A4', chao: '#3A2A22'};
const RUA = {fundo: '#7CC0D8', chao: '#2F383F'};
const AZUL = {fundo: '#34406B', chao: '#222B4A'};
const QUADROS: Quadro[] = [
  {Cena: Doenca, ...CASA}, {Cena: SemTempo, ...RUA}, {Cena: Rotina, ...RUA}, {Cena: Veia, ...RUA}, {Cena: Mercado, ...CASA}, {Cena: Volta, ...RUA},
  {Cena: QueOvo, ...CASA}, {Cena: Aniversario, ...CASA}, {Cena: Cabeca, ...RUA}, {Cena: PeleEmFlor, ...CASA}, {Cena: Contagem, ...CASA},
  {Cena: SemEscola, ...CASA}, {Cena: MaoNaTesta, ...CASA}, {Cena: VozDoPlantao, ...AZUL}, {Cena: Lanche, ...CASA}, {Cena: SemGrito, ...CASA},
  {Cena: Sentou, ...CASA}, {Cena: QuePena, ...AZUL}, {Cena: Casquinhas, ...CASA}, {Cena: AcordouBom, ...CASA}, {Cena: Escondido, ...CASA}, {Cena: Quinta, ...CASA},
];

export const AFlorDaPele = (props: Roteiro) => <Episodio {...props} quadros={QUADROS} />;
