import type {ReactNode} from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TextoDaTela, useFonte, type Legendas, type Palavra} from '../Narracao';
import {AMARELO, Balao, Cerebro, Chave, CORAL, Dino, Grito, Pessoa, Tenis} from './Desenhos';

export type Roteiro = Legendas & {cenas: number[]};

const CHAO = 1190;

type CenaProps = {
  /** Segundos desde o começo da cena. */
  t: number;
  /** Segundo, dentro da cena, em que a palavra é dita. */
  em: (palavra: string) => number;
};

const rampa = (t: number, de: number, dur = 0.35) =>
  interpolate(t, [de, de + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const salto = (t: number, de: number) =>
  spring({frame: (t - de) * 30, fps: 30, config: {damping: 11, stiffness: 190}});

const Em = ({x, y, s = 1, r = 0, o = 1, children}: {x: number; y: number; s?: number; r?: number; o?: number; children: ReactNode}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>{children}</g>
);

const Texto = ({x, y, tam, cor = '#fff', children}: {x: number; y: number; tam: number; cor?: string; children: string}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={tam} fill={cor}>{children}</text>
);

const Coracao = ({cor}: {cor: string}) => (
  <path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" fill={cor} />
);

// 1. Quatro chamados que ele não ouve, e o grito.
const Chamado = ({t, em}: CenaProps) => {
  const grito = em('grito');
  const susto = t >= grito;
  const treme = susto ? Math.exp(-(t - grito) * 4) * 26 : 0;
  const lugares = [[250, 330], [790, 270], [192, 580], [866, 520]];
  return (
    <g transform={`translate(${Math.sin(t * 70) * treme} ${Math.cos(t * 57) * treme})`}>
      {!susto && lugares.map(([x, y], i) => {
        const de = i * 0.55 - 0.3;
        return t >= de && (
          <Em key={i} x={x} y={y} s={salto(t, de) * (0.85 + i * 0.07)} o={1 - rampa(t, de + 0.9) * 0.55}>
            <Balao texto="Téo..." />
          </Em>
        );
      })}
      <Em x={540} y={CHAO - (susto ? salto(t, grito) * 40 * Math.exp(-(t - grito) * 5) : 0)}>
        <Pessoa
          tipo="teo" t={t} olhar={susto ? [0, -0.4] : [0.8, 0.9]} boca={susto ? 'aberta' : 'sorriso'}
          sobrancelha={susto ? 18 : 0} maoE={susto ? [-150, -470] : undefined}
          maoD={susto ? [150, -470] : [150, -300 + Math.sin(t * 9) * 26]}
          naMaoD={susto ? undefined : <Em x={10} y={-6} s={0.95}><Dino /></Em>}
        />
      </Em>
      {susto && <Em x={690} y={CHAO - 62} r={20}><g transform="translate(140 0)"><Dino /></g></Em>}
      {susto && <Em x={540} y={390} s={salto(t, grito) * 0.98} r={-5}><Grito texto="TÉO!" /></Em>}
    </g>
  );
};

// 2. A TV na cabeça dele.
const Canais = ({t, em}: CenaProps) => {
  const liga = Math.max(0, em('cabeça') - 0.4);
  const canal = Math.floor(Math.max(0, t - liga) / 0.42) % 4;
  const chiado = (Math.max(0, t - liga) % 0.42) < 0.08;
  return (
    <>
      <Em x={540} y={CHAO}>
        <Pessoa
          tipo="teo" t={t} olhar={t < liga ? [0, 0] : [0, -1]} boca={t < liga ? 'sorriso' : 'reta'}
          sobrancelha={t < liga ? 0 : 10} maoD={t < liga ? [160, -470 + Math.sin(t * 14) * 24] : undefined}
        />
      </Em>
      {t >= liga && (
        <Em x={540} y={350} s={salto(t, liga)}>
          <path d="M-40 -170 L-120 -270 M40 -170 L120 -270" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
          <rect x={-270} y={-180} width={540} height={350} rx={50} fill="#F2994A" />
          <rect x={-235} y={-145} width={470} height={280} rx={34} fill={['#8ECAE6', '#222B52', '#CDEAC0', '#FFC8DD'][canal]} />
          {canal === 0 && <Em x={0} y={90} s={1.4}><Dino /></Em>}
          {canal === 1 && (
            <>
              {[[-170, -90], [150, -60], [-100, 70], [180, 80]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7} fill="#fff" />)}
              <path d="M0 -110 Q50 -50 34 50 H-34 Q-50 -50 0 -110 Z" fill="#fff" />
              <path d="M-34 10 L-70 64 L-30 50 Z M34 10 L70 64 L30 50 Z" fill="#E5383B" />
              <circle cy={-30} r={17} fill="#3A86FF" />
              <path d="M-20 54 L0 108 L20 54 Z" fill={AMARELO} />
            </>
          )}
          {canal === 2 && (
            <>
              <circle r={88} fill="#fff" stroke="#231815" strokeWidth={8} />
              <path d="M0 -36 L34 -11 L21 29 H-21 L-34 -11 Z" fill="#231815" />
              <path d="M0 -36 V-86 M34 -11 L82 -28 M21 29 L52 70 M-21 29 L-52 70 M-34 -11 L-82 -28" stroke="#231815" strokeWidth={8} />
            </>
          )}
          {canal === 3 && (
            <>
              <path d="M40 -80 V60" stroke="#6A4C93" strokeWidth={16} />
              <path d="M40 -80 Q100 -60 90 0" stroke="#6A4C93" strokeWidth={16} fill="none" strokeLinecap="round" />
              <ellipse cx={8} cy={64} rx={40} ry={28} fill="#6A4C93" />
            </>
          )}
          {chiado && <rect x={-235} y={-145} width={470} height={280} rx={34} fill="#fff" opacity={0.85} />}
          <circle cx={540 / 2 - 60} cy={152} r={10} fill="#fff" />
        </Em>
      )}
      {t >= liga && [0, 1, 2].map((i) => <circle key={i} cx={540} cy={548 + i * 27} r={12 - i * 2} fill="#fff" opacity={salto(t, liga)} />)}
    </>
  );
};

// 3. O tênis fica pelo caminho.
const Caminho = ({t, em}: CenaProps) => {
  const anda = em('caminho');
  const acha = em('dinossauro');
  const larga = Math.max(anda, acha - 0.35);
  const x = interpolate(t, [0, anda, larga, acha + 0.35], [230, 250, 470, 730], {extrapolateRight: 'clamp'});
  const andando = t > anda && t < acha + 0.35;
  const queda = rampa(t, larga, 0.3);
  const par = (
    <>
      <Tenis cor="#E5383B" />
      <g transform="translate(70 0)"><Tenis cor="#3A86FF" /></g>
    </>
  );
  const adeus = em('adeus');
  return (
    <>
      <Em x={890} y={CHAO - 660}>
        <rect x={-120} y={-150} width={240} height={250} rx={18} fill="#ffffff" opacity={0.14} />
        <path d="M-120 -25 H120 M0 -150 V100" stroke="#ffffff" strokeWidth={8} opacity={0.2} />
      </Em>
      {t < anda + 0.2 && <Em x={620} y={400} s={salto(t, 0)}><Balao texto="Guarda o tênis!" tamanho={60} cor={CORAL} /></Em>}
      {t < acha + 0.3 && <Em x={900} y={CHAO} s={salto(t, larga - 0.4)}><Dino /></Em>}
      <Em x={x} y={CHAO}>
        <Pessoa
          tipo="teo" t={t} descalco olhar={t < anda ? [0.5, -0.8] : t < adeus ? [1, 0.5] : [0, 0]}
          boca={t >= larga ? 'aberta' : 'sorriso'} passo={andando ? t * 13 : undefined}
          maoD={t < larga ? [120, -270] : t < acha + 0.3 ? [150, -330] : [140, -400 + Math.sin(t * 8) * 14]}
          naMaoD={t < larga ? <Em x={-30} y={34} s={0.9}>{par}</Em> : t < acha + 0.3 ? undefined : <Em x={0} y={-6}><Dino /></Em>}
        />
      </Em>
      {t >= larga && (
        <Em x={190} y={interpolate(queda, [0, 1], [CHAO - 260, CHAO])} r={(1 - queda) * 70} s={1.15}>{par}</Em>
      )}
      {t >= adeus && <Em x={250} y={CHAO - 220} s={salto(t, adeus)}><Balao texto="tchau..." tamanho={48} /></Em>}
    </>
  );
};

// 4. Cada um pensando uma coisa.
const Distantes = ({t, em}: CenaProps) => {
  const vira = Math.max(0.6, em('ligo') + 0.5);
  return (
    <>
      <rect x={540} y={-100} width={640} height={CHAO + 70} fill="#000" opacity={0.22} />
      <path d={`M540 ${CHAO} L510 1000 L575 820 L505 620 L570 420 L540 200`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rampa(t, 0.2, 1.4)} stroke="#fff" strokeWidth={9} fill="none" opacity={0.75} strokeLinejoin="round" />
      <Em x={270} y={CHAO}>
        <Pessoa tipo="mae" t={t} olhar={[-1, 0.2]} boca="triste" sobrancelha={14} maoE={[-20, -500]} maoD={[30, -470]} />
      </Em>
      <Em x={810} y={CHAO}>
        <Pessoa tipo="teo" t={t + 1.3} olhar={[1, 0.9]} boca="triste" sobrancelha={20} />
      </Em>
      {t < vira ? (
        <Em x={400} y={175} s={salto(t, 0.1)}><Balao texto="Ele não liga..." tamanho={50} /></Em>
      ) : (
        <Em x={790} y={430} s={salto(t, vira)}><Balao texto="Defeito?" tamanho={56} /></Em>
      )}
    </>
  );
};

// 5. O nome, o que não é e o que é.
const Nome = ({t, em}: CenaProps) => {
  const nome = em('tdah');
  const cerebro = em('cérebro') - 0.25;
  const cartao = (y: number, texto: string, de: number, risco: number) => t >= de && (
    <Em x={540} y={y} s={salto(t, de)}>
      <rect x={-420} y={-78} width={840} height={156} rx={40} fill="#fff" />
      <Texto x={0} y={25} tam={72} cor="#231815">{texto}</Texto>
      <path d="M-400 14 L400 -14" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rampa(t, risco, 0.25)} stroke="#E5383B" strokeWidth={13} opacity={t >= risco ? 1 : 0} />
    </Em>
  );
  if (t < cerebro) {
    const p = em('preguiça');
    const f = em('falta');
    const e = em('educação');
    return (
      <>
        {t >= nome - 0.1 && <Em x={540} y={460} s={salto(t, nome - 0.1)}><Texto x={0} y={0} tam={290} cor={AMARELO}>TDAH</Texto></Em>}
        {t < nome - 0.1 && <Em x={540} y={CHAO}><Pessoa tipo="teo" t={t} olhar={[0, -0.6]} boca="reta" sobrancelha={12} /></Em>}
        {cartao(700, 'preguiça', p - 0.15, p + 0.35)}
        {cartao(910, 'falta de educação', f - 0.15, e + 0.35)}
      </>
    );
  }
  const barra = (y: number, texto: string, fase: number, de: number) => (
    <g opacity={0.35 + 0.65 * rampa(t, de)}>
      <Texto x={540} y={y - 48} tam={62}>{texto}</Texto>
      <rect x={200} y={y - 13} width={680} height={26} rx={13} fill="#ffffff55" />
      <circle cx={540 + Math.sin(t * 5 + fase) * 200 + Math.sin(t * 11 + fase) * 110} cy={y} r={40} fill={AMARELO} />
    </g>
  );
  return (
    <>
      <Em x={540} y={440} s={salto(t, cerebro) * 1.55 + Math.sin(t * 5) * 0.025}><Cerebro /></Em>
      {barra(840, 'atenção', 0, em('atenção') - 0.2)}
      {barra(1050, 'impulso', 2, em('impulso') - 0.2)}
    </>
  );
};

// 6. Chegar perto, uma coisa de cada vez.
const Perto = ({t, em}: CenaProps) => {
  const chega = em('chegar');
  const pede = em('pedir');
  const ajuda = em('ajuda');
  const k = rampa(t, chega, 0.5);
  return (
    <>
      <Em x={interpolate(k, [0, 1], [230, 370])} y={CHAO}>
        <Pessoa
          tipo="mae" t={t} ajoelhar={k} olhar={k > 0.5 ? [0.9, 0] : [0.9, 0.5]}
          boca={k > 0.5 ? 'sorriso' : 'aberta'} sobrancelha={k > 0.5 ? 6 : -18}
          maoD={k > 0.5 ? [285, -345] : [150, -720]}
        />
      </Em>
      <Em x={740} y={CHAO}>
        <Pessoa tipo="teo" t={t + 1} olhar={k > 0.5 ? [-0.9, -0.1] : [0.6, 0.8]} boca={k > 0.5 ? 'sorriso' : 'triste'} sobrancelha={k > 0.5 ? 0 : 18} />
      </Em>
      {t < chega && (
        <Em x={620} y={300} s={0.55 * salto(t, 0)}>
          <Grito texto="TÉO!" />
          <path d="M-430 260 L430 -260" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rampa(t, em('não'), 0.3)} stroke="#fff" strokeWidth={46} opacity={t >= em('não') ? 1 : 0} />
        </Em>
      )}
      {t >= pede && (
        <Em x={540} y={360} s={salto(t, pede)}>
          <path d="M-60 100 L-110 175 L10 100 Z" fill="#CFE6F7" />
          <rect x={-210} y={-130} width={420} height={240} rx={70} fill="#CFE6F7" />
          <Em x={-20} y={50} s={1.9}><Tenis cor="#E5383B" /></Em>
          {t >= ajuda - 0.1 && (
            <Em x={200} y={-110} s={salto(t, ajuda - 0.1)}>
              <circle r={62} fill="#2FA84F" />
              <path d="M-28 2 L-6 24 L30 -20" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </Em>
          )}
        </Em>
      )}
    </>
  );
};

// 7. O fio que liga os dois.
const Familia = ({t, em}: CenaProps) => {
  const liga = em('tdah');
  const fim = em('família');
  const retrato = (cx: number, cy: number, r: number, cor: string, id: string, pessoa: ReactNode) => (
    <>
      <clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
      <circle cx={cx} cy={cy} r={r + 14} fill="#fff" />
      <circle cx={cx} cy={cy} r={r} fill={cor} />
      <g clipPath={`url(#${id})`}>{pessoa}</g>
    </>
  );
  return (
    <>
      <path d="M330 480 C330 800 760 560 760 880" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rampa(t, liga, Math.max(0.6, fim - liga))} stroke={AMARELO} strokeWidth={20} fill="none" strokeLinecap="round" />
      {retrato(330, 400, 220, '#7D4E9E', 'mae', <Em x={330} y={1170}><Pessoa tipo="mae" t={t} olhar={t > fim ? [0.9, 0.9] : [0, 0]} boca={t > fim ? 'aberta' : 'reta'} sobrancelha={t > fim ? 16 : 0} /></Em>)}
      {retrato(760, 920, 220, '#3B7EA1', 'teo', <Em x={760} y={1430}><Pessoa tipo="teo" t={t + 1} olhar={[-0.7, -0.9]} /></Em>)}
      {t > fim && <Em x={545} y={680} s={salto(t, fim) * 1.9}><Coracao cor={CORAL} /></Em>}
    </>
  );
};

// 8. A chave na mão.
const Bolsa = ({t, em}: CenaProps) => {
  const mostra = em('mão') - 0.5;
  const zoom = 1.25 + rampa(t, mostra, 0.5) * 0.12;
  const brilho = salto(t, mostra);
  return (
    <g transform={`translate(540 ${CHAO}) scale(${zoom}) translate(-540 ${-CHAO})`}>
      <Em x={500} y={CHAO + 190}>
        <Pessoa
          tipo="mae" t={t} olhar={t < mostra ? [-0.5 + Math.sin(t * 5) * 0.5, 1] : [1, 0]}
          boca={t < mostra ? 'reta' : 'aberta'} sobrancelha={t < mostra ? 8 : 20}
          maoE={[-70 + Math.sin(t * 9) * 26, -420]} maoD={[215, -690]}
          naMaoD={<Em x={0} y={-46} r={180 + Math.sin(t * 3) * 8}><Em x={0} y={-26} s={0.75}><Chave /></Em></Em>}
        />
        <path d="M-190 -430 Q-70 -580 50 -430" stroke="#5B3A1E" strokeWidth={18} fill="none" />
        <path d="M-210 -430 H70 L95 -190 H-235 Z" fill="#8A5A2B" />
        <rect x={-95} y={-430} width={50} height={64} rx={10} fill={AMARELO} />
      </Em>
      {t >= mostra && Array.from({length: 6}, (_, i) => (
        <path key={i} d="M0 -105 V-150" stroke={AMARELO} strokeWidth={12} strokeLinecap="round" opacity={brilho}
          transform={`translate(715 590) rotate(${-28 + i * 34 + Math.sin(t * 6) * 5}) scale(${brilho})`} />
      ))}
      {t < mostra && [[250, 480], [730, 380]].map(([x, y], i) => (
        <Em key={x} x={x} y={y + Math.sin(t * 3 + i) * 14} o={0.75}><Texto x={0} y={0} tam={110}>?</Texto></Em>
      ))}
    </g>
  );
};

// 9. A mãe, ainda menina, ao lado do Téo.
const Virada = ({t, em}: CenaProps) => {
  const troca = em('também') - 0.35;
  const k = rampa(t, troca, 0.7);
  const eco = em('grito');
  return (
    <>
      <circle cx={540} cy={730} r={420 + k * 70} fill="#FFE8B0" opacity={0.16 + k * 0.16} />
      <Em x={345} y={CHAO} o={1 - k}>
        <Pessoa tipo="mae" t={t} ajoelhar={1} olhar={[0.9, 0]} boca="reta" sobrancelha={18} />
      </Em>
      <Em x={345} y={CHAO} o={k}>
        <Pessoa tipo="menina" t={t} olhar={t > eco + 0.5 ? [0.9, 0] : [0, 0.5]} boca={t > eco + 0.5 ? 'sorriso' : 'triste'} sobrancelha={16} maoD={[194, -240]} />
      </Em>
      <Em x={735} y={CHAO}>
        <Pessoa tipo="teo" t={t + 1} olhar={[-0.9, 0]} boca={t > eco + 0.5 ? 'sorriso' : 'reta'} sobrancelha={12} maoE={k > 0.5 ? [-194, -240] : undefined} />
      </Em>
      {t > eco + 0.5 && <Em x={540} y={420} s={salto(t, eco + 0.5) * 2.4}><Coracao cor={CORAL} /></Em>}
    </>
  );
};

const CENAS = [
  {Cena: Chamado, fundo: '#1F4E79', chao: '#14324F'},
  {Cena: Canais, fundo: '#5B2C6F', chao: '#3E1C4D'},
  {Cena: Caminho, fundo: '#1B6B63', chao: '#0F4A45'},
  {Cena: Distantes, fundo: '#3D4663', chao: '#262D44'},
  {Cena: Nome, fundo: '#14324F', chao: '#0D2338'},
  {Cena: Perto, fundo: '#1B6B63', chao: '#0F4A45'},
  {Cena: Familia, fundo: '#4A2359', chao: '#33163F'},
  {Cena: Bolsa, fundo: '#3D4663', chao: '#262D44'},
  {Cena: Virada, fundo: '#8A4B2F', chao: '#5C2E1B'},
];

const chave = (s: string) => s.toLowerCase().replace(/[^\p{L}]/gu, '');

export const OGrito = ({duracao, telas, cenas}: Roteiro) => {
  useFonte();
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const n = Math.max(0, cenas.findLastIndex((c) => t >= c));
  const inicio = cenas[n] ?? 0;
  const palavras: Palavra[] = telas
    .flatMap((x) => x.palavras)
    .filter((p) => p.inicio >= inicio && p.inicio < (cenas[n + 1] ?? Infinity));
  const em = (alvo: string) => {
    const p = palavras.find((x) => chave(x.texto) === alvo);
    if (!p) throw new Error(`Palavra "${alvo}" não está na cena ${n + 1}`);
    return p.inicio - inicio;
  };
  const {Cena, fundo, chao} = CENAS[n];
  const inicios = telas.map((x, i) => (i === 0 ? 0 : x.palavras[0].inicio));
  const tela = inicios.findLastIndex((x) => t >= x);
  const entrada = n === 0 ? 1 : spring({frame: (t - inicio) * fps, fps, config: {damping: 18, stiffness: 200}});

  return (
    <AbsoluteFill style={{background: fundo}}>
      <Audio src={staticFile('narracao.wav')} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(540 700) scale(${1.08 - entrada * 0.08}) translate(-540 -700)`}>
          <rect x={-100} y={CHAO - 30} width={1280} height={900} fill={chao} />
          {telas.length > 0 && <Cena t={t - inicio} em={em} />}
        </g>
        <rect y={CHAO + 40} width={1080} height={800} fill={chao} />
        <rect width={(1080 * Math.min(t, duracao)) / duracao} height={14} fill={AMARELO} />
      </svg>
      {tela >= 0 && <TextoDaTela key={tela} tela={telas[tela]} inicio={tela === 0 ? -1 : inicios[tela]} topo={940} letra={84} />}
    </AbsoluteFill>
  );
};
