import type {ReactNode} from 'react';
import {interpolate} from 'remotion';
import {AMARELO, Balao, CORAL, Fogo, Formiga, Grito, Meia, Pantufa, Pessoa, Sandalia, Tenis} from '../Desenhos';
import {CHAO, Coracao, Em, Episodio, rampa, salto, Texto, type CenaProps, type Quadro, type Roteiro} from '../Episodio';
import {FormigaNaRede} from './Rede';
import {Casarao, Coqueiro, Pedras, Rua} from './Salvador';

type P = Parameters<typeof Pessoa>[0];
const TROCADOS: P['pes'] = [<Sandalia key="s" />, <Pantufa key="p" />];

// ---------- elenco ----------
const Claudia = (p: Omit<P, 'tipo'>) => <Pessoa tipo="mae" pes={TROCADOS} {...p} />;
const Thales = (p: Omit<P, 'tipo'>) => <Pessoa tipo="thales" mochila {...p} />;
const Porteiro = (p: Omit<P, 'tipo'>) => (
  <Pessoa tipo="mae" {...p} visual={{pele: '#8A5636', sombra: '#6F4329', camisa: '#4A7FB5', calca: '#23395B', cabelo: 'quepe'}} pes={[<Tenis key="a" cor="#231815" />, <Tenis key="b" cor="#231815" />]} />
);
const Dete = (p: Omit<P, 'tipo'>) => (
  <Pessoa tipo="mae" {...p} visual={{pele: '#7A4A2E', sombra: '#633A23', camisa: '#fff', calca: '#fff', cabelo: 'turbante'}} />
);
const MaeA = (p: Omit<P, 'tipo'>) => (
  <Pessoa tipo="mae" {...p} visual={{pele: '#D9A074', sombra: '#BD8257', camisa: '#6CCB9F', calca: '#6A4C93', cabelo: 'liso'}} />
);
const MaeB = (p: Omit<P, 'tipo'>) => (
  <Pessoa tipo="mae" {...p} visual={{pele: '#9A6240', sombra: '#7D4D31', camisa: '#B892E0', calca: '#33415C', cabelo: 'coque'}} />
);

// ---------- objetos e ajudas ----------
const Fundo = ({cor, o = 1}: {cor: string; o?: number}) => <rect x={-300} y={-300} width={1700} height={CHAO + 700} fill={cor} opacity={o} />;

const Etiqueta = ({children}: {children: string}) => (
  <g>
    <rect x={50} y={54} width={children.length * 34 + 56} height={78} rx={18} fill="#fff" />
    <text x={78} y={111} fontFamily="Poppins" fontWeight={800} fontSize={50} fill="#231815">{children}</text>
  </g>
);

const Camera = ({z, x, y, children}: {z: number; x: number; y: number; children: ReactNode}) => (
  <g transform={`translate(540 640) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
);

const Ladeira = ({anda = 0}: {anda?: number}) => (
  <>
    <circle cx={900} cy={150} r={60} fill={AMARELO} />
    {['#F28C9A', '#6FB7E9', '#F6C445', '#8FD19E', '#E9B0E0', '#F2A65A'].map((c, i) => {
      const x = (((i * 300 - anda) % 1800) + 1800) % 1800 - 320;
      return <Casarao key={c} cor={c} l={270} a={720 + (i % 3) * 50} x={x} />;
    })}
    <Em x={((520 - anda * 1.1) % 1900 + 1900) % 1900 - 300} y={1190} s={1.2}><Coqueiro /></Em>
    <Pedras />
  </>
);

const Celular = ({t}: {t: number}) => (
  <g>
    <rect x={-34} y={-62} width={68} height={116} rx={12} fill="#231815" />
    <circle cx={0} cy={-40} r={9} fill="#5B6670" />
    {t % 0.8 < 0.45 && <circle cx={20} cy={-42} r={6} fill="#E5383B" />}
  </g>
);

const Banca = ({t, copos = 0, derrama = 0, enche = 0, placa}: {t: number; copos?: number; derrama?: number; enche?: number; placa: [string, string]}) => (
  <g>
    <path d="M-330 -760 V0 M330 -760 V0" stroke="#7A4B2A" strokeWidth={20} />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-360 + i * 90} -780 h90 v70 q-45 44 -90 0 Z`} fill={i % 2 ? '#fff' : '#E5383B'} />)}
    <rect x={-360} y={-250} width={720} height={250} fill="#fff" />
    <path d="M-360 -250 H360 V-190 Q330 -160 300 -190 Q270 -160 240 -190 Q210 -160 180 -190 Q150 -160 120 -190 Q90 -160 60 -190 Q30 -160 0 -190 Q-30 -160 -60 -190 Q-90 -160 -120 -190 Q-150 -160 -180 -190 Q-210 -160 -240 -190 Q-270 -160 -300 -190 Q-330 -160 -360 -190 Z" fill="#DCE8F2" />
    <Texto x={0} y={-92} tam={58} cor="#B5533C">{placa[0]}</Texto>
    <Texto x={0} y={-44} tam={36} cor="#231815">{placa[1]}</Texto>
    <g transform="translate(-210 -250)">
      <path d="M-100 -130 H100 L84 0 H-84 Z" fill="#9AA5AD" /><ellipse cy={-130} rx={100} ry={24} fill="#F6E3B4" stroke="#7F8B94" strokeWidth={10} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40} -160 q16 -24 0 -48 q-16 -24 0 -46`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 4 + i)} strokeLinecap="round" />)}
    </g>
    {Array.from({length: copos}, (_, i) => (
      <g key={i} transform={`translate(${70 + i * 130} -250)`}>
        <path d="M-40 -104 H40 L30 0 H-30 Z" fill="#fff" stroke="#C7D3DC" strokeWidth={6} />
        <path d={`M${-31 - enche * 6} ${-6 - enche * 92} H${31 + enche * 6} L30 -4 H-30 Z`} fill="#F6E3B4" />
      </g>
    ))}
    {derrama > 0 && (
      <g fill="#F6E3B4">
        <path d={`M28 -350 Q14 -300 ${40} -250 H112 Q130 -300 112 -350 Z`} opacity={0.95} />
        <ellipse cx={70} cy={-248} rx={60 + derrama * 190} ry={14 + derrama * 10} />
        {[-60, 20, 110, 190].map((x, i) => <rect key={x} x={x} y={-246} width={26} height={Math.max(0, derrama * (120 + (i % 2) * 70) - i * 10)} rx={13} />)}
      </g>
    )}
  </g>
);

const Volume = ({nivel, cor}: {nivel: number; cor: string}) => (
  <g>
    <Texto x={540} y={110} tam={46}>VOLUME</Texto>
    {Array.from({length: 12}, (_, i) => <rect key={i} x={186 + i * 60} y={135} width={46} height={64} rx={10} fill={i < nivel ? cor : '#00000055'} />)}
  </g>
);

const Xis = ({t, de, x, y, s = 1}: {t: number; de: number; x: number; y: number; s?: number}) =>
  t >= de ? <Em x={x} y={y} s={salto(t, de) * s}><path d="M-52 -52 L52 52 M52 -52 L-52 52" stroke="#E5383B" strokeWidth={30} strokeLinecap="round" /></Em> : null;

const Plateia = ({t, olhar, rindo, filma}: {t: number; olhar: [number, number]; rindo?: boolean; filma?: boolean}) => (
  <g>
    <Em x={95} y={CHAO - 40} s={0.8}><Porteiro t={t} olhar={olhar} boca={rindo ? 'aberta' : 'sorriso'} /></Em>
    <Em x={905} y={CHAO - 40} s={0.8}><MaeA t={t + 1} olhar={[-olhar[0], olhar[1]]} boca={rindo ? 'aberta' : 'reta'} /></Em>
    <Em x={1040} y={CHAO - 30} s={0.8}><MaeB t={t + 2} olhar={[-olhar[0], olhar[1]]} boca={rindo ? 'aberta' : 'sorriso'} maoE={filma ? [-120, -650] : undefined} />{filma && <Em x={-125} y={-680}><Celular t={t} /></Em>}</Em>
  </g>
);

// ---------- cenas ----------
// 0. Ontem: o grito.
const Ontem = ({t, em}: CenaProps) => {
  const tenis = em('causa') - 0.1;
  const treme = 5 + Math.exp(-t * 3) * 18;
  if (t >= tenis) {
    return (
      <>
        <Ladeira />
        <Camera z={2.6} x={560} y={CHAO - 90}>
          <Pedras />
          <Em x={440} y={CHAO} s={1.5}><Tenis cor="#E5383B" /></Em><Em x={590} y={CHAO} s={1.5}><Tenis cor="#3A86FF" /></Em>
          <Em x={555} y={CHAO - 190 + Math.abs(Math.sin(t * 7)) * 22}><path d="M-16 -70 H16 V-20 H42 L0 30 L-42 -20 H-16 Z" fill={AMARELO} /></Em>
        </Camera>
        <Etiqueta>ONTEM</Etiqueta>
      </>
    );
  }
  const rua = em('rua') - 0.1;
  return (
    <>
      <g transform={`translate(${Math.sin(t * 80) * treme} ${Math.cos(t * 67) * treme})`}>
        <Ladeira />
        {t >= rua && [[70, 560], [330, 590], [640, 560], [930, 610]].map(([x, y], i) => (
          <Em key={x} x={x} y={y} s={salto(t, rua + i * 0.07) * 0.42}>
            <circle r={150} fill="#fff" /><clipPath id={`viz${i}`}><circle r={138} /></clipPath>
            <circle r={138} fill="#2B6777" /><g clipPath={`url(#viz${i})`}><g transform="translate(0 790)">{i % 2 ? <MaeA t={t} boca="aberta" olhar={[0.3, 1]} /> : <MaeB t={t} boca="aberta" olhar={[-0.3, 1]} />}</g></g>
          </Em>
        ))}
        <Em x={300} y={CHAO}>
          <Em x={0} y={-790}><Fogo t={t} /></Em>
          <Pessoa tipo="mae" t={0} boca="riso" sobrancelha={-26} olhar={[0.9, 0.4]} maoE={[-150, -720]} maoD={[190, -640]} />
        </Em>
        <Em x={790} y={CHAO}><Pessoa tipo="thales" t={t} descalco mochila olhar={[0.7, 1]} boca="sorriso" /></Em>
        <Em x={1000} y={CHAO + 14} s={0.45}><Formiga t={t} /></Em>
        <Em x={690} y={330} s={0.72} r={-5}><Grito texto="THALES!" /></Em>
      </g>
      <Etiqueta>ONTEM</Etiqueta>
    </>
  );
};

// 1. Hoje: um pé de cada.
const Hoje = ({t, em}: CenaProps) => {
  const pe = em('pé') - 0.15;
  const sand = em('sandália') - 0.1;
  const pant = em('pantufa') - 0.1;
  const porta = (
    <>
      <Fundo cor="#F2B8A0" /><rect x={-300} y={CHAO - 30} width={1700} height={700} fill="#8F9498" />
      <rect x={250} y={250} width={580} height={920} rx={20} fill="#fff" /><rect x={290} y={290} width={500} height={880} fill="#3C5A66" />
      <rect x={250} y={1150} width={580} height={30} fill="#D8D8D8" />
      <Texto x={930} y={480} tam={70} cor="#B5533C">27</Texto>
    </>
  );
  if (t < pe) {
    return (
      <>
        {porta}
        <Em x={540} y={CHAO} s={interpolate(t, [0, pe], [0.86, 1.02])}>
          <Claudia t={t} boca="sorriso" sobrancelha={-8} passo={t * 9} maoD={[150, -470]} />
          <Em x={150} y={-380}><path d="M-52 0 Q0 -110 52 0" stroke="#5B3A1E" strokeWidth={12} fill="none" /><rect x={-70} y={0} width={140} height={100} rx={14} fill="#8A5A2B" /></Em>
        </Em>
        <Etiqueta>HOJE</Etiqueta>
      </>
    );
  }
  const foco = t >= pant ? 660 : t >= sand ? 420 : 545;
  const z = t >= sand ? 3.9 : 2.3;
  return (
    <>
      <Camera z={z} x={foco} y={CHAO - 85}>
        {porta}
        <rect x={380} y={CHAO - 420} width={66} height={400} fill="#33415C" /><rect x={605} y={CHAO - 420} width={66} height={400} fill="#33415C" />
        <Em x={410} y={CHAO} s={1.5}><Sandalia /></Em><Em x={635} y={CHAO} s={1.5}><Pantufa /></Em>
      </Camera>
      {t >= pant && [-150, -115, -80, -45, -20].map((a) => <path key={a} d="M330 0 H410" stroke={AMARELO} strokeWidth={22} strokeLinecap="round" transform={`translate(540 800) rotate(${a}) scale(${salto(t, pant)})`} />)}
      <Etiqueta>HOJE</Etiqueta>
    </>
  );
};

// 2. Boca de zíper.
const Calado = ({t, em}: CenaProps) => {
  const nao = em('não') - 0.35;
  return (
    <>
      <Fundo cor={t < nao ? '#3E7C8A' : '#2F4B73'} />
      <Em x={540} y={1960 + (t < nao ? 0 : 20)} s={t < nao ? 2.4 : 2.7}>
        <Thales t={t} pisca={false} olhar={t < nao ? [0.5, 1] : t < nao + 0.7 ? [-0.9, 0] : [0.9, 0]} boca={t < nao ? 'aberta' : 'ziper'} sobrancelha={t < nao ? 16 : -4} />
      </Em>
      {t < nao && (
        <Em x={880} y={420} s={salto(t, 0.05)}><circle r={165} fill="#fff" /><circle r={150} fill="#F2B8A0" /><Em x={-30} y={70} s={1.8}><Pantufa /></Em></Em>
      )}
    </>
  );
};

// 3. Ladeira abaixo.
const Pressa = ({t, em}: CenaProps) => {
  const anda = em('anda') - 0.05;
  const ja = em('já') - 0.1;
  const falando = t >= anda && t < em('lerdo') + 0.6;
  return (
    <>
      <Ladeira anda={t * 330} />
      <Em x={720} y={CHAO}>
        <Claudia t={t} passo={t * 13} olhar={falando ? [-0.9, 0.3] : [1, 0]} boca={falando && Math.sin(t * 24) > -0.2 ? 'aberta' : 'reta'} sobrancelha={-14} maoE={[-200, -330]} maoD={[140, -560 + Math.sin(t * 13) * 40]} />
      </Em>
      <Em x={290} y={CHAO}>
        <Thales t={t} passo={t * 11} olhar={t > ja ? [0.9, 0.9] : [0.4, -0.6]} boca="sorriso" maoD={[215, -330]} />
      </Em>
      {falando && <Em x={400} y={190} s={salto(t, anda)}><Balao texto={t < em('que') - 0.05 ? 'Anda, Thales!' : 'Que menino lerdo!'} tamanho={56} cor={CORAL} /></Em>}
      {t >= ja && <Em x={300} y={470} s={salto(t, ja)}><Balao texto="Já vou." tamanho={64} /></Em>}
    </>
  );
};

// 4. Morde o riso.
const MordeRiso = ({t, em}: CenaProps) => {
  const morde = em('morde') - 0.35;
  if (t < morde) {
    return (
      <Camera z={3.4} x={600 + Math.sin(t * 6) * 14} y={CHAO - 90}>
        <Ladeira anda={900 + t * 330} />
        <rect x={570} y={CHAO - 500} width={62} height={480} fill="#33415C" />
        <Em x={600} y={CHAO - Math.abs(Math.sin(t * 7)) * 26} s={1.5} r={Math.sin(t * 7) * 10}><Pantufa /></Em>
      </Camera>
    );
  }
  return (
    <>
      <Fundo cor="#E58F65" />
      <Em x={540 + Math.sin(t * 60) * 5} y={1990} s={2.6}>
        <Thales t={0} pisca={false} olhar={[0.9, 0.2]} boca="segura" sobrancelha={-10} />
        <circle cx={-72} cy={-440} r={38} fill="#E5735A" opacity={0.55} /><circle cx={72} cy={-440} r={38} fill="#E5735A" opacity={0.55} />
      </Em>
    </>
  );
};

// 5. O porteiro.
const Portaria = ({t, em}: CenaProps) => {
  const sete = em('sete') - 0.1;
  const porteiro = em('porteiro') - 0.15;
  const pe = em('pé') - 0.25;
  if (t < porteiro) {
    return (
      <>
        <Rua t={t} /><Pedras />
        <Em x={400} y={CHAO}><Claudia t={t} passo={t < sete ? t * 11 : undefined} sobrancelha={-10} boca="reta" /></Em>
        <Em x={660} y={CHAO}><Thales t={t} passo={t < sete ? t * 11 : undefined} boca="segura" olhar={[-0.8, 0.4]} /></Em>
        {t >= sete && (
          <Em x={540} y={150} s={salto(t, sete) * 0.85}>
            <rect x={-250} y={-130} width={500} height={250} rx={34} fill="#14202B" stroke="#fff" strokeWidth={12} />
            <Texto x={0} y={35} tam={150} cor="#FF5A4D">07:10</Texto><Texto x={0} y={92} tam={38}>portão fecha às 07:00</Texto>
          </Em>
        )}
      </>
    );
  }
  return (
    <>
      <Rua t={t} /><Pedras />
      <Em x={300} y={CHAO}><Porteiro t={t} olhar={t < pe ? [0.9, 0.2] : [0.8, 1]} boca={Math.sin(t * 20) > 0 ? 'aberta' : 'sorriso'} sobrancelha={t < pe ? 0 : 16} maoD={[150, -720 + Math.sin(t * 12) * 20]} /></Em>
      <Em x={790} y={CHAO}><Claudia t={t} olhar={[-0.8, 0]} boca="sorriso" /></Em>
      {t < pe ? (
        <Em x={560} y={175} s={salto(t, porteiro + 0.3)}><Balao texto="Bom dia!" tamanho={64} /></Em>
      ) : (
        <>
          <path d={`M390 440 L${840} ${CHAO - 70}`} stroke={AMARELO} strokeWidth={10} strokeDasharray="24 20" strokeDashoffset={-t * 120} />
          <Em x={560} y={175} s={salto(t, pe)}><Balao texto="Bom dia, coelho." tamanho={56} /></Em>
        </>
      )}
    </>
  );
};

// 6. A moça do mingau.
const Mingau = ({t, em}: CenaProps) => {
  const mesa = em('mesa') - 0.45;
  const enche = rampa(t, em('enche'), 0.8);
  return (
    <>
      <Fundo cor="#8FCFE0" /><Casarao cor="#F28C9A" l={400} a={900} x={-80} /><Casarao cor="#F6C445" l={420} a={860} x={720} /><Pedras />
      <Em x={540} y={CHAO - 90}><Dete t={t} olhar={t < em('copo') ? [0.2, 0.9] : [1, 0.8]} boca={t < mesa ? 'sorriso' : 'aberta'} sobrancelha={t < mesa ? 0 : 18} maoE={[-150, -430]} maoD={[92, -480]} /></Em>
      <Em x={540} y={CHAO + 10}>
        <Banca t={t} copos={1} enche={enche} derrama={rampa(t, mesa, 1)} placa={['MINGAU DA DETE', 'fiado só amanhã']} />
        <g transform="translate(92 -480)"><path d="M10 -20 L120 -80" stroke="#7F8B94" strokeWidth={14} strokeLinecap="round" /><path d="M-40 -14 H40 Q34 34 0 34 Q-34 34 -40 -14 Z" fill="#9AA5AD" /><rect x={-22} y={30} width={26} height={110} rx={13} fill="#F6E3B4" /></g>
      </Em>
    </>
  );
};

// 7. As mães.
const Maes = ({t, em}: CenaProps) => {
  const cutuca = em('cutuca') - 0.05;
  const filma = em('tava') - 0.1;
  if (t < filma) {
    const k = t >= cutuca ? Math.abs(Math.sin((t - cutuca) * 11)) * Math.exp(-(t - cutuca) * 1.4) : 0;
    const vira = t >= em('outra', 2) - 0.1;
    return (
      <>
        <Rua t={t} /><Pedras />
        <Em x={340 + k * 30} y={CHAO + 330} s={1.35}><MaeA t={t} olhar={[0.9, 0.9]} boca={k > 0.2 ? 'aberta' : 'sorriso'} maoD={[150 + k * 40, -500]} /></Em>
        <Em x={770 + k * 22} y={CHAO + 330} s={1.35}><MaeB t={t + 1} olhar={vira ? [0.2, 0.6] : [0.9, 0.9]} boca="sorriso" sobrancelha={vira ? -12 : 0} maoE={vira ? [-30, -560] : undefined} />{vira && <Em x={-30} y={-600}><Celular t={t} /></Em>}</Em>
      </>
    );
  }
  return (
    <>
      <Fundo cor="#2C2440" />
      <Em x={540} y={610} s={0.9 + salto(t, filma) * 0.1} r={-3}>
        <rect x={-330} y={-560} width={660} height={1160} rx={70} fill="#111" /><rect x={-300} y={-520} width={600} height={1080} rx={44} fill="#8F9498" />
        <clipPath id="tela"><rect x={-300} y={-520} width={600} height={1080} rx={44} /></clipPath>
        <g clipPath="url(#tela)">
          <rect x={-300} y={-520} width={600} height={620} fill="#F6C445" />
          <rect x={-150} y={-520} width={110} height={800} fill="#33415C" /><rect x={60} y={-520} width={110} height={800} fill="#33415C" />
          <Em x={-110} y={300} s={2.3}><Sandalia /></Em><Em x={100} y={300 - Math.abs(Math.sin(t * 5)) * 12} s={2.3}><Pantufa /></Em>
        </g>
        <rect x={-270} y={-490} width={220} height={74} rx={20} fill="#E5383B" /><Texto x={-160} y={-437} tam={46}>AO VIVO</Texto>
        <rect x={-270} y={420} width={540} height={96} rx={26} fill="#000000AA" /><Texto x={0} y={483} tam={42}>grupo das mães: 43 vendo</Texto>
      </Em>
    </>
  );
};

// 8. O dia dela, antes das sete.
const Manha = ({t, em}: CenaProps) => {
  const quatro = em('acordou') - 0.1;
  const quintal = em('lavou') - 0.1;
  const cuscuz = em('fez') - 0.1;
  const dois = em('vocês') - 0.1;
  const lista = em('ela') - 0.1;
  if (t < quatro) {
    return (<><Rua t={t} /><Pedras /><Em x={540} y={CHAO + 420} s={1.5}><Claudia t={t} boca="sorriso" olhar={[0.4, 0]} /></Em></>);
  }
  if (t < quintal) {
    return (
      <>
        <Fundo cor="#1D2447" /><circle cx={860} cy={210} r={80} fill="#F3EFC8" /><circle cx={825} cy={190} r={72} fill="#1D2447" />
        <Em x={540} y={CHAO + 420} s={1.5}><Pessoa tipo="mae" t={0} pisca={false} boca="riso" sobrancelha={8} maoE={[-150, -760]} maoD={[150, -760]} visual={{camisa: '#8E9BD8'}} /></Em>
        <Em x={200} y={170} s={salto(t, quatro) * 0.9}><rect x={-170} y={-80} width={340} height={160} rx={30} fill="#0C1024" stroke="#fff" strokeWidth={8} /><Texto x={0} y={42} tam={112} cor="#7CF29A">04:00</Texto></Em>
      </>
    );
  }
  if (t < cuscuz) {
    return (
      <>
        <Fundo cor="#27335E" /><circle cx={880} cy={190} r={70} fill="#F3EFC8" />
        <rect x={-100} y={700} width={1280} height={480} fill="#4B587F" /><rect x={-300} y={CHAO - 30} width={1700} height={300} fill="#5C7C94" />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={(i * 173) % 1080} cy={CHAO - 10 - ((i * 37) % 60)} r={16 + (i % 4) * 9} fill="#fff" opacity={0.75} />)}
        <Em x={500 + Math.sin(t * 8) * 60} y={CHAO}>
          <path d={`M210 -760 L${120 + Math.sin(t * 16) * 60} -30`} stroke="#8A5A2B" strokeWidth={18} strokeLinecap="round" /><rect x={50 + Math.sin(t * 16) * 60} y={-50} width={150} height={50} rx={12} fill="#F2C14E" />
          <Pessoa tipo="mae" t={t} boca="riso" olhar={[0.4, 0.7]} visual={{camisa: '#8E9BD8'}} maoE={[120, -470]} maoD={[172, -560]} />
        </Em>
      </>
    );
  }
  if (t < lista) {
    const n = Math.max(1, Math.min(10, Math.ceil((t - cuscuz) / 0.13)));
    return (
      <>
        <Fundo cor="#F0DDB6" />
        <Em x={540} y={1050}><Pessoa tipo="mae" t={t} boca={t < dois ? 'riso' : 'sorriso'} olhar={[0, 0.6]} visual={{camisa: '#8E9BD8'}} maoE={[-190, -520]} maoD={[190, -520]} /></Em>
        <rect x={-100} y={640} width={1280} height={600} fill="#B5533C" /><rect x={-100} y={640} width={1280} height={26} fill="#8F3F2C" />
        {Array.from({length: n}, (_, i) => (
          <Em key={i} x={140 + (i % 5) * 200} y={800 + Math.floor(i / 5) * 165} s={salto(t, cuscuz + i * 0.13) * (t >= dois && i > 1 ? 0.92 : 1)} o={t >= dois && i > 1 ? 0.45 : 1}>
            <ellipse cy={24} rx={88} ry={22} fill="#fff" /><path d="M-62 20 Q-58 -66 0 -68 Q58 -66 62 20 Z" fill="#F7C93E" /><path d="M-30 -20 h8 M6 -40 h8 M20 -6 h8 M-8 0 h8" stroke="#D9A521" strokeWidth={7} strokeLinecap="round" />
          </Em>
        ))}
        {t >= dois && <Em x={540} y={1110} s={salto(t, dois)}><Texto x={0} y={0} tam={62}>moradores da casa: 2</Texto></Em>}
      </>
    );
  }
  const itens: [string, boolean][] = [['acordar às quatro', true], ['lavar o quintal', true], ['cuscuz (pra dez)', true], ['olhar pra baixo', false]];
  return (
    <>
      <Fundo cor="#24303A" />
      <Em x={540} y={600} r={-2}>
        <rect x={-430} y={-430} width={860} height={860} rx={24} fill="#FFF9E8" /><Texto x={0} y={-310} tam={76} cor="#B5533C">hoje eu tenho que</Texto>
        {itens.map(([x, ok], i) => {
          const de = ok ? lista + 0.05 + i * 0.12 : em('olhar') - 0.1;
          return (
            <g key={x} transform={`translate(-350 ${-170 + i * 145})`}>
              <rect y={-44} width={70} height={70} rx={14} fill="none" stroke="#231815" strokeWidth={9} />
              {ok && t >= de && <path d="M12 -12 L30 10 L66 -46" stroke="#2FA84F" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
              {!ok && t >= de && <ellipse cx={380} cy={-10} rx={420 * salto(t, de)} ry={64} fill="none" stroke="#E5383B" strokeWidth={13} />}
              <text x={110} y={14} fontFamily="Poppins" fontWeight={800} fontSize={66} fill="#231815">{x}</text>
            </g>
          );
        })}
      </Em>
    </>
  );
};

// 9. Aí ela olha.
const Olha = ({t, em}: CenaProps) => {
  const olha = em('olha') - 0.05;
  const pes = em('mainha') - 0.75;
  const rosto = em('mainha') - 0.1;
  const incendio = em('incêndio');
  const mudo = em('fica') - 0.2;
  if (t < pes) {
    return (<><Rua t={t} /><Pedras /><Em x={540} y={CHAO + 640} s={1.9}><Claudia t={t} pisca={false} olhar={t < olha ? [0.3, 0] : [0, 1]} boca={t < olha ? 'sorriso' : 'reta'} sobrancelha={t < olha ? 0 : 14} /></Em></>);
  }
  if (t < rosto) {
    return (<Camera z={2.4} x={550} y={CHAO - 120}><Pedras /><rect x={390} y={CHAO - 420} width={66} height={400} fill="#33415C" /><rect x={600} y={CHAO - 420} width={66} height={400} fill="#33415C" /><Em x={420} y={CHAO} s={1.4}><Sandalia /></Em><Em x={632} y={CHAO} s={1.4}><Pantufa /></Em></Camera>);
  }
  const fogo = t >= incendio && t < mudo;
  const nivel = fogo ? 12 : t >= mudo ? 0 : t >= em('desligada') ? 0 : t >= em('dois') ? 4 : 2;
  return (
    <>
      <Fundo cor={fogo ? '#8E1B1B' : '#3D5A73'} /><Fundo cor="#26304F" o={rampa(t, mudo, 0.5)} />
      <Em x={540} y={CHAO + 390 + rampa(t, mudo, 1.2) * 40} s={1.35 - rampa(t, mudo, 1.4) * 0.12}>
        {fogo && <Em x={0} y={-790} s={salto(t, incendio)}><Fogo t={t} /></Em>}
        <Claudia t={t} pisca={false} marejado={t >= mudo + 0.6} olhar={t >= mudo ? [0, 0.9] : [0, 0.2]} boca={fogo ? 'riso' : 'reta'} sobrancelha={fogo ? -26 : t >= mudo ? 24 : 6} maoE={fogo ? [-185, -720] : undefined} maoD={fogo ? [185, -720] : undefined} />
      </Em>
      <g opacity={1 - rampa(t, em('som'), 0.6)}><Volume nivel={nivel} cor={fogo ? AMARELO : '#fff'} /></g>
    </>
  );
};

// 10. Eu fiz errado outra vez.
const Errado = ({t, em}: CenaProps) => {
  const rosto = em('diz') - 0.3;
  if (t < rosto) {
    const k = rampa(t, em('esconde'), 0.6);
    return (
      <Camera z={3} x={540} y={CHAO - 85}>
        <Pedras />
        <path d={`M${632 - k * 130} ${CHAO - 420} V${CHAO - 30}`} stroke="#2A3650" strokeWidth={66} /><Em x={632 - k * 130} y={CHAO - 12} s={1.4}><Pantufa /></Em>
        <path d={`M435 ${CHAO - 420} V${CHAO - 30}`} stroke="#33415C" strokeWidth={66} /><Em x={435} y={CHAO} s={1.4}><Sandalia /></Em>
      </Camera>
    );
  }
  const diz = em('eu') - 0.1;
  const s = interpolate(t, [diz, em('vez') + 0.6], [1.35, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <Fundo cor="#34406B" />
      <Em x={540} y={CHAO + (s - 0.8) * 700} s={s}><Claudia t={t} pisca={false} marejado olhar={[0, 1]} boca={t >= diz && Math.sin(t * 15) > 0.3 ? 'aberta' : 'triste'} sobrancelha={26} /></Em>
      <Xis t={t} de={em('errado')} x={230} y={360} /><Xis t={t} de={em('outra')} x={850} y={290} /><Xis t={t} de={em('vez')} x={870} y={640} />
    </>
  );
};

// 11. A mesma frase, nos dois.
const Mesma = ({t, em}: CenaProps) => {
  const junta = em('pensa') - 0.1;
  if (t < em('é') - 0.15) {
    return (<><Fundo cor="#34406B" /><Em x={540} y={1980} s={2.5}><Thales t={t} pisca={false} marejado olhar={[-0.7, -0.4]} boca="reta" sobrancelha={20} /></Em></>);
  }
  const k = rampa(t, junta, 0.7);
  const so = (x: number, quem: ReactNode) => (
    <g><Em x={x} y={CHAO} s={0.78}>{quem}</Em><Xis t={9} de={0} x={x - 120} y={250} s={0.7} /><Xis t={9} de={0} x={x + 110} y={205} s={0.7} /><Xis t={9} de={0} x={x + 40} y={370} s={0.7} /></g>
  );
  return (
    <>
      <Fundo cor="#34406B" />
      {so(290, <Claudia t={t} marejado olhar={[k, 0.8 - k * 0.5]} boca="triste" sobrancelha={24} />)}
      {so(790, <Thales t={t} marejado olhar={[-k, 0.8 - k * 1.2]} boca="triste" sobrancelha={22} />)}
      <rect x={533} y={-100} width={14} height={(CHAO + 130) * (1 - k)} fill="#fff" />
    </>
  );
};

// 12. Tira um. Tira o outro.
const Tira = ({t, em}: CenaProps) => {
  const senta = em('senta');
  const um = em('tira') + 0.15;
  const outro = em('tira', 2) + 0.15;
  const pergunta = em('thales') - 0.1;
  const ja = em('já') - 0.1;
  const sentado = t >= senta + 0.15;
  const voo = (de: number, x0: number, x1: number, cor: string) => {
    const k = rampa(t, de, 0.45);
    return t >= de && <Em x={x0 + (x1 - x0) * k} y={CHAO + 16 - Math.sin(k * Math.PI) * 240} r={k * 360}><Tenis cor={cor} /></Em>;
  };
  const perto = t >= em('tira') - 0.1 && t < pergunta;
  const cena = (
    <>
      <Rua t={t} /><Pedras />
      <Em x={300} y={CHAO}><Claudia t={t} pisca={false} marejado={t < ja} olhar={[0.9, 1]} boca={t >= pergunta && t < ja && Math.sin(t * 20) > 0 ? 'aberta' : 'reta'} sobrancelha={20} /></Em>
      <Em x={720} y={CHAO + (sentado ? 14 : 0)}>
        <Thales
          t={t} sentar={sentado ? 1 : 0} olhar={t >= ja || t < senta ? [-0.7, -0.8] : t >= outro ? [0.5, 1] : [-0.5, 1]} boca="sorriso"
          pes={[t >= um ? <Meia key="a" /> : <Tenis key="a" cor="#E5383B" />, t >= outro ? <Meia key="b" dedo /> : <Tenis key="b" cor="#3A86FF" />]}
          maoE={sentado && t < um ? [-122, -58] : undefined} maoD={sentado && t >= um && t < outro ? [122, -58] : undefined}
        />
      </Em>
      {voo(um, 590, 910, '#E5383B')}{voo(outro, 850, 1000, '#3A86FF')}
    </>
  );
  return (
    <>
      {perto ? <Camera z={1.75} x={750} y={CHAO - 260}>{cena}</Camera> : cena}
      {t >= pergunta && t < ja && <Em x={680} y={190} s={salto(t, pergunta)}><Balao texto="O que é isso, menino?" tamanho={50} cor={CORAL} ponta={[-300, 90]} /></Em>}
      {t >= ja && <Em x={690} y={500} s={salto(t, ja)}><Balao texto="Já vou, mainha." tamanho={54} /></Em>}
    </>
  );
};

// 13. Coisa melhor pra ver.
const Dedao = ({t, em}: CenaProps) => {
  const dedo = em('dedão') - 0.2;
  const pronto = em('pronto') - 0.15;
  const agora = em('agora') - 0.1;
  if (t >= dedo && t < pronto) {
    return (
      <Camera z={7} x={575} y={CHAO - 45}>
        <Rua t={t} /><Pedras />
        <rect x={505} y={CHAO - 200} width={42} height={170} fill="#B06F45" /><Em x={526} y={CHAO} s={1.3}><Meia /></Em>
        <Em x={571} y={CHAO - 19 - Math.abs(Math.sin(t * 9)) * 2} r={Math.sin(t * 9) * 12}><ellipse rx={16} ry={13} fill="#B06F45" /><path d="M4 -9 Q15 -8 14 2 Q7 0 4 -9 Z" fill="#F4C9A8" /></Em>
      </Camera>
    );
  }
  const heroi = <Thales t={t} descalco boca={t >= pronto ? 'riso' : 'sorriso'} olhosFechados={t >= agora + 0.6} maoE={[-125, t >= pronto ? -470 : -200]} maoD={[125, t >= pronto ? -470 : -200]} />;
  if (t < agora) {
    return (<><Rua t={t} /><Pedras /><Em x={540} y={CHAO - Math.abs(Math.sin(rampa(t, 0, 0.4) * Math.PI)) * 60} s={1.35}>{heroi}</Em></>);
  }
  return (
    <>
      <Rua t={t} /><Pedras />
      <Plateia t={t} olhar={[0.9, 0.9]} rindo filma />
      <Em x={330} y={CHAO}><Claudia t={t} pisca={false} olhar={[0.9, 0.6]} boca="aberta" sobrancelha={18} /></Em>
      <path d={`M620 ${CHAO + 20} L440 -100 H820 Z`} fill="#FFF3B0" opacity={0.35} />
      <Em x={620} y={CHAO + 6}>{heroi}</Em>
    </>
  );
};

// 14. A formiga de ontem.
const Confissao = ({t, em}: CenaProps) => {
  const flash = em('tinha') - 0.1;
  const volta = em('ninguém') - 0.2;
  if (t < flash || t >= volta) {
    return (
      <>
        <Rua t={t} /><Pedras />
        <Camera z={1.15} x={550} y={CHAO - 480}>
          <Em x={330} y={CHAO}><Claudia t={t} marejado olhar={[0.9, 0.8]} boca="reta" sobrancelha={20} /></Em>
          <Em x={740} y={CHAO}><Thales t={t} descalco marejado={t >= volta} olhar={[-0.9, -0.9]} boca={Math.sin(t * 17) > 0 ? 'aberta' : 'reta'} sobrancelha={14} /></Em>
        </Camera>
      </>
    );
  }
  const cai1 = em('caía');
  const sobe1 = em('levantava');
  const cai2 = em('caía', 2);
  const sobe2 = em('levantava', 2);
  const chao = (cai: number, sobe: number) => rampa(t, cai, 0.3) - rampa(t, sobe, 0.3);
  const k = Math.max(0, chao(cai1, sobe1)) + Math.max(0, chao(cai2, sobe2));
  const x = interpolate(t, [flash, cai1, sobe1, cai2, sobe2, volta], [330, 480, 480, 580, 580, 800]);
  return (
    <>
      <Fundo cor="#E0A458" />{[180, 480, 780].map((y) => <path key={y} d={`M-100 ${y} H1180`} stroke="#C88B3F" strokeWidth={10} />)}
      <rect x={-100} y={1060} width={1280} height={200} fill="#B87A33" />
      <Em x={x} y={1060 - k * 20} s={2}>
        <g transform={`rotate(${k * 160} 0 -46)`}><Formiga t={t} parada={k > 0.1} pao={0} /></g>
        <Em x={6 + k * 150} y={k * 40} r={k * 38} s={1.15}><g transform="translate(0 0)"><Pao /></g></Em>
      </Em>
      {k > 0.6 && [-1, 0, 1].map((i) => <Em key={i} x={x + i * 80} y={760 + Math.abs(i) * 24} r={t * 160}><path d="M0 -26 L8 -8 L26 0 L8 8 L0 26 L-8 8 L-26 0 L-8 -8 Z" fill={AMARELO} /></Em>)}
      <Etiqueta>ONTEM</Etiqueta>
    </>
  );
};

const Pao = () => (
  <g transform="translate(0 -82)">
    <path d="M-92 0 V-78 Q-118 -92 -108 -122 Q-96 -146 -60 -142 H60 Q96 -146 108 -122 Q118 -92 92 -78 V0 Z" fill="#C98A45" />
    <path d="M-76 -14 V-84 Q-98 -96 -90 -114 Q-82 -128 -56 -126 H56 Q82 -128 90 -114 Q98 -96 76 -84 V-14 Z" fill="#F6DCA6" />
  </g>
);

// 15. Ela não sabe o que dizer.
const SemPalavras = ({t, em}: CenaProps) => {
  const abre = em('abre');
  const fecha = em('fecha');
  const ajeita = em('ajeita') - 0.25;
  if (t < ajeita) {
    return (<><Fundo cor="#4A6A80" /><Em x={540} y={2390} s={2.35}><Claudia t={t} pisca={false} marejado olhar={[0.5, 0.7]} boca={t >= abre && t < fecha ? 'aberta' : 'reta'} sobrancelha={24} /></Em></>);
  }
  return (
    <>
      <Rua t={t} /><Pedras />
      <Camera z={1.45} x={560} y={CHAO - 400}>
        <Em x={380} y={CHAO}><Claudia t={t} ajoelhar={1} marejado olhar={[0.9, 0.3]} boca="sorriso" sobrancelha={18} maoD={[300 + Math.sin(t * 9) * 8, -350]} /></Em>
        <Em x={735} y={CHAO}><Thales t={t} descalco olhar={[-0.9, 0]} boca="reta" sobrancelha={8} /></Em>
        <Em x={380} y={CHAO}><circle cx={300 + Math.sin(t * 9) * 8} cy={-350} r={25} fill="#B06F45" /></Em>
      </Camera>
    </>
  );
};

// 16. A vida da formiga já tá ganha.
const Ganha = ({t, em}: CenaProps) => {
  const vida = em('vida') - 0.15;
  const mas = em('mas') - 0.15;
  const sorri = em('sorrindo') - 0.3;
  if (t < mas) {
    return (
      <>
        <Rua t={t} /><Pedras />
        <Em x={330} y={CHAO}><Claudia t={t} ajoelhar={1} olhar={[0.9, 0]} boca={Math.sin(t * 18) > 0 ? 'aberta' : 'sorriso'} sobrancelha={10} maoD={[285, -345]} /></Em>
        <Em x={700} y={CHAO}><Thales t={t} descalco olhar={[-0.8, 0]} boca="sorriso" /></Em>
        {t >= vida && <Em x={620} y={300} s={salto(t, vida) * 0.95}><path d="M-160 120 L-280 200 L-90 150 Z" fill="#CFE6F7" /><FormigaNaRede t={t} /></Em>}
      </>
    );
  }
  return (<><Fundo cor="#F2A65A" /><Em x={540} y={2390} s={2.35}><Claudia t={t} pisca={false} marejado={t < sorri} olhosFechados={t >= sorri} olhar={[0.4, 0.4]} boca={t >= sorri ? 'riso' : 'sorriso'} sobrancelha={10} /></Em>{t >= sorri && <Em x={860} y={330} s={salto(t, sorri) * 1.6}><Coracao cor="#E5383B" /></Em>}</>);
};

// 17. Dois copos, nem uma gota.
const DoisCopos = ({t, em}: CenaProps) => {
  const gota = em('gota') - 0.2;
  return (
    <>
      <Fundo cor="#8FCFE0" /><Casarao cor="#F28C9A" l={400} a={900} x={-80} /><Casarao cor="#F6C445" l={420} a={860} x={720} /><Pedras />
      <Em x={540} y={CHAO - 90}><Dete t={t} olhar={[0.3, 0.3]} olhosFechados={t >= gota} boca={t >= gota ? 'riso' : 'sorriso'} maoE={[-150, -300]} maoD={[280, -420]} /></Em>
      <Em x={540} y={CHAO + 10}><Banca t={t} copos={2} enche={rampa(t, 0.1, 0.8)} placa={['MINGAU DA DETE', 'hoje é por minha conta']} /></Em>
      {t >= em('não') && <Em x={850} y={330} s={salto(t, em('não'))}><circle r={92} fill="#2FA84F" /><path d="M-42 4 L-10 36 L44 -30" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Em>}
    </>
  );
};

// 18. De mão dada.
const MaoDada = ({t, em}: CenaProps) => {
  const acabou = em('acabou') - 0.35;
  const mao = em('mão') - 0.3;
  if (t < acabou) {
    const so = em('vergonha') - 0.2;
    return t < so ? (
      <><Fundo cor="#2F4B73" /><Em x={540} y={1980} s={2.7}><Thales t={t} pisca={false} olhar={[0.9, 0]} boca="ziper" /></Em></>
    ) : (
      <><Rua t={t} /><Pedras /><rect x={-100} y={-100} width={1280} height={1500} fill="#14202B" opacity={0.5} /><Plateia t={t} olhar={[0.9, 0.8]} filma rindo /><Em x={540} y={CHAO}><Claudia t={t} marejado olhar={[0, 1]} boca="triste" sobrancelha={24} /></Em></>
    );
  }
  const cena = (
    <>
      <Rua t={t} /><Pedras />
      <Em x={345} y={CHAO}><Claudia t={t} passo={t * 7} olhar={[0.7, 0.6]} boca="sorriso" maoD={[195, -330]} /></Em>
      <Em x={735} y={CHAO}><Thales t={t} descalco passo={t * 8} olhar={[-0.7, -0.6]} boca="sorriso" maoE={[-195, -330]} /></Em>
    </>
  );
  return t < mao ? cena : (
    <><Camera z={interpolate(t, [mao, mao + 1.2], [1.1, 1.25], {extrapolateRight: 'clamp'})} x={540} y={CHAO - 480}>{cena}</Camera><Em x={545} y={560} s={salto(t, mao + 0.3) * 2.2}><Coracao cor="#E5383B" /></Em></>
  );
};

// 19. O tênis ficou na calçada.
const Problema = ({t, em}: CenaProps) => {
  const tenis = em('tênis') - 0.3;
  const grito = em('thales') - 0.02;
  if (t < tenis) {
    return (<><Fundo cor="#3E7C8A" /><Em x={540} y={1980} s={2.5}><Thales t={t} pisca={false} olhar={t < em('problema') ? [0.6, 0] : [0, 1]} boca={t < em('problema') ? 'sorriso' : 'aberta'} sobrancelha={16} /></Em></>);
  }
  const leva = Math.max(0, t - tenis - 0.7) * 60;
  if (t < grito) {
    return (
      <>
        <Rua t={t} /><Pedras />
        {[['#E5383B', 330], ['#3A86FF', 640]].map(([cor, x]) => (
          <g key={cor}>
            {[-46, 20, 86].map((d, i) => <Em key={d} x={(x as number) + d * 1.6 + leva} y={CHAO + 16} s={0.62}><Formiga t={t + i * 0.2} pao={0} parada={leva === 0} /></Em>)}
            <Em x={(x as number) + leva} y={CHAO - 26 - Math.abs(Math.sin(t * 14)) * 6} s={2.4}><Tenis cor={cor as string} /></Em>
          </g>
        ))}
      </>
    );
  }
  const treme = 5 + Math.exp(-(t - grito) * 3) * 18;
  return (
    <g transform={`translate(${Math.sin(t * 80) * treme} ${Math.cos(t * 67) * treme})`}>
      <Fundo cor="#8E1B1B" />
      <Em x={540} y={CHAO + 560} s={1.35}><Em x={0} y={-790}><Fogo t={t} /></Em><Claudia t={0} pisca={false} boca="riso" sobrancelha={-26} maoE={[-185, -720]} maoD={[185, -720]} /></Em>
      <Em x={540} y={260} s={salto(t, grito) * 0.8} r={-5}><Grito texto="THALES!" /></Em>
    </g>
  );
};

const RUA = {fundo: '#7CC0D8', chao: '#2F383F'};
const QUADROS: Quadro[] = [
  {Cena: Ontem, ...RUA}, {Cena: Hoje, ...RUA}, {Cena: Calado, fundo: '#3E7C8A', chao: '#22303A'}, {Cena: Pressa, ...RUA},
  {Cena: MordeRiso, ...RUA}, {Cena: Portaria, ...RUA}, {Cena: Mingau, ...RUA}, {Cena: Maes, ...RUA},
  {Cena: Manha, fundo: '#7CC0D8', chao: '#1B2433'}, {Cena: Olha, fundo: '#7CC0D8', chao: '#1F2840'}, {Cena: Errado, fundo: '#34406B', chao: '#222B4A'},
  {Cena: Mesma, fundo: '#34406B', chao: '#222B4A'}, {Cena: Tira, ...RUA}, {Cena: Dedao, ...RUA}, {Cena: Confissao, ...RUA}, {Cena: SemPalavras, ...RUA},
  {Cena: Ganha, ...RUA}, {Cena: DoisCopos, ...RUA}, {Cena: MaoDada, ...RUA}, {Cena: Problema, ...RUA},
];

export const OTroco = (props: Roteiro) => <Episodio {...props} quadros={QUADROS} />;
