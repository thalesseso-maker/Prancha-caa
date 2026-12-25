import {AMARELO} from '../Desenhos';
import {Em, Texto} from '../Episodio';

const FITAS = ['#E5383B', AMARELO, '#3FA34D', '#3A86FF', '#FF7AB6', '#FF9F1C', '#fff'];

export const Coqueiro = () => (
  <g>
    <path d="M0 0 Q-34 -240 26 -470" stroke="#8A5A2B" strokeWidth={30} fill="none" strokeLinecap="round" />
    {[-165, -130, -95, -55, -18, 14].map((a) => (
      <path key={a} transform={`translate(26 -470) rotate(${a})`} d="M0 0 Q100 -70 210 24 Q100 -14 0 0 Z" fill="#2E8B4F" />
    ))}
    {[[6, -452], [40, -446], [24, -428]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={17} fill="#6B4423" />)}
  </g>
);

/** Baía de Todos-os-Santos com o Elevador Lacerda, vista da janela (580 x 340). */
export const Janela = ({t}: {t: number}) => (
  <g>
    <clipPath id="vidro"><rect width={580} height={340} rx={16} /></clipPath>
    <g clipPath="url(#vidro)">
      <rect width={580} height={340} fill="#9ADCF0" />
      <circle cx={90} cy={80} r={38} fill={AMARELO} />
      <rect y={205} width={580} height={140} fill="#1E88A8" />
      {[230, 262].map((y, i) => <path key={y} d={`M${20 + Math.sin(t + i) * 12} ${y} h60 M${190 + Math.sin(t + i) * 12} ${y} h46`} stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />)}
      <g transform={`translate(${130 + t * 7} 226)`}><path d="M-34 0 H34 L22 18 H-22 Z" fill="#fff" /><path d="M0 -4 V-56 L32 -10 Z" fill="#E5383B" /></g>
      <path d="M400 340 V150 Q480 110 580 120 V340 Z" fill="#3B7D4C" />
      {['#E98A7B', AMARELO, '#7DB7E8'].map((c, i) => (
        <g key={c} transform={`translate(${440 + i * 48} 78)`}><rect width={44} height={64} fill={c} /><path d="M-3 0 L22 -22 L47 0 Z" fill="#B5533C" /><rect x={15} y={24} width={14} height={24} fill="#fff" /></g>
      ))}
      <g fill="#F7F3E8">
        <rect x={318} y={92} width={56} height={250} /><rect x={308} y={78} width={76} height={18} />
        <rect x={370} y={112} width={90} height={24} />
      </g>
      {[116, 150, 184, 218, 252, 286].map((y) => <rect key={y} x={338} y={y} width={16} height={22} fill="#7C95A3" />)}
    </g>
    <rect width={580} height={340} rx={16} fill="none" stroke="#fff" strokeWidth={18} />
  </g>
);

export const Casarao = ({cor, l, a, x}: {cor: string; l: number; a: number; x: number}) => (
  <g transform={`translate(${x} ${1190 - a})`}>
    <rect width={l} height={a} fill={cor} />
    <path d={`M-14 4 L${l / 2} -84 L${l + 14} 4 Z`} fill="#B5533C" />
    <rect y={0} width={l} height={14} fill="#fff" />
    {[0.13, 0.57].map((k) => [90, 330].map((y) => (
      <g key={`${k}${y}`} transform={`translate(${l * k} ${y})`}>
        <path d={`M0 150 V38 Q${l * 0.15} -20 ${l * 0.3} 38 V150 Z`} fill="#fff" />
        <path d={`M10 142 V44 Q${l * 0.15} 0 ${l * 0.3 - 10} 44 V142 Z`} fill="#2B6777" />
      </g>
    )))}
  </g>
);

/** Rua de casarões coloridos, com a escola no meio e fitinhas na grade. */
export const Rua = ({t}: {t: number}) => (
  <g>
    <circle cx={930} cy={150} r={64} fill={AMARELO} />
    <Casarao cor="#F28C9A" l={250} a={800} x={-60} />
    <Casarao cor="#6FB7E9" l={260} a={760} x={890} />
    <rect x={190} y={420} width={700} height={770} fill="#F6C445" />
    <path d="M190 430 Q210 330 340 322 Q400 210 540 205 Q680 210 740 322 Q870 330 890 430 Z" fill="#F6C445" stroke="#fff" strokeWidth={18} />
    <rect x={190} y={424} width={700} height={16} fill="#fff" />
    {[250, 700].map((x) => [520, 750].map((y) => (
      <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><path d="M0 170 V50 Q65 -20 130 50 V170 Z" fill="#fff" /><path d="M14 160 V56 Q65 4 116 56 V160 Z" fill="#2B6777" /></g>
    )))}
    <path d="M445 1190 V850 Q540 760 635 850 V1190 Z" fill="#fff" /><path d="M463 1190 V858 Q540 788 617 858 V1190 Z" fill="#7A4B2A" />
    <rect x={345} y={300} width={390} height={100} rx={20} fill="#fff" />
    <Texto x={540} y={374} tam={68} cor="#231815">ESCOLA</Texto>
    <Em x={90} y={1190} s={1.25}><Coqueiro /></Em>
    {[-60, 850].map((x) => (
      <g key={x}>
        <g stroke="#2B4C5F" strokeWidth={14} strokeLinecap="round">
          {[0, 60, 120, 180, 240].map((d) => <path key={d} d={`M${x + 20 + d} 910 V1190`} />)}
          <path d={`M${x} 955 H${x + 290}`} strokeWidth={18} />
        </g>
        {Array.from({length: 17}, (_, i) => (
          <path key={i} d={`M${x + 12 + i * 16.5} 955 q${Math.sin(t * 3 + i) * 12} 48 ${Math.sin(t * 3 + i + 1) * 9} ${88 + (i % 3) * 18}`} stroke={FITAS[i % 7]} strokeWidth={10} fill="none" />
        ))}
      </g>
    ))}
  </g>
);

export const Pedras = () => (
  <g>
    <rect x={-100} y={1160} width={1280} height={500} fill="#6B6F72" />
    {[0, 1, 2].map((l) => Array.from({length: 15}, (_, i) => (
      <ellipse key={`${l}${i}`} cx={-60 + i * 88 + (l % 2) * 44} cy={1174 + l * 24} rx={36} ry={9} fill="#83888B" />
    )))}
  </g>
);

export const Varal = ({t, y}: {t: number; y: number}) => (
  <g>
    <path d={`M-20 ${y} Q540 ${y + 110} 1100 ${y}`} stroke="#fff" strokeWidth={6} fill="none" />
    {Array.from({length: 15}, (_, i) => {
      const k = (i + 0.5) / 15;
      return <path key={i} transform={`translate(${-20 + k * 1120} ${y + 220 * k * (1 - k)}) rotate(${Math.sin(t * 4 + i) * 8})`} d="M-24 0 H24 V62 L0 42 L-24 62 Z" fill={FITAS[i % 6]} />;
    })}
  </g>
);
