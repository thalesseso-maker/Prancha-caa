import type {ReactNode} from 'react';

const PELE = '#B06F45';
const SOMBRA = '#935733';
const CABELO = '#2B1A14';
const TINTA = '#231815';
export const AMARELO = '#FFD23F';
export const CORAL = '#FF7A66';
export const VERDE = '#6CCB5F';

type Ponto = [number, number];
type Boca = 'sorriso' | 'aberta' | 'triste' | 'reta' | 'riso' | 'segura' | 'ziper';

const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Origem no chão, entre os pés. */
export const Dino = ({soCabeca}: {soCabeca?: boolean}) => (
  <g>
    {!soCabeca && (<>
    <path d="M-40 -46 Q-100 -40 -128 -84 Q-104 -6 -30 -14 Z" fill={VERDE} />
    {[-52, -24, 4].map((x) => (
      <path key={x} d={`M${x - 16} -68 L${x} -100 L${x + 16} -70 Z`} fill="#F2994A" />
    ))}
    <ellipse cx={0} cy={-46} rx={62} ry={36} fill={VERDE} />
    <rect x={-40} y={-30} width={24} height={30} rx={9} fill="#56AD4B" />
    <rect x={18} y={-30} width={24} height={30} rx={9} fill="#56AD4B" />
    </>)}
    <path d="M22 -60 L42 -124 L78 -118 L58 -40 Z" fill={VERDE} />
    <rect x={34} y={-148} width={84} height={48} rx={22} fill={VERDE} />
    <circle cx={74} cy={-130} r={6} fill={TINTA} />
    <path d="M88 -112 Q100 -108 110 -114" stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

export const Tenis = ({cor}: {cor: string}) => (
  <g>
    <path d="M-36 -8 L-34 -48 Q-14 -56 0 -40 Q22 -26 46 -24 Q56 -20 54 -8 Z" fill={cor} />
    <rect x={-40} y={-14} width={98} height={14} rx={7} fill="#fff" />
    <path d="M-6 -34 L6 -44 M6 -28 L18 -38" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const Chave = () => (
  <g>
    <circle r={34} fill="none" stroke="#FFE38A" strokeWidth={16} />
    <path d="M0 40 V136 M0 104 H30 M0 130 H36" stroke="#FFE38A" strokeWidth={16} strokeLinecap="round" fill="none" />
  </g>
);

export const Cerebro = () => (
  <g>
    <path
      d="M0 -120 C-50 -165 -125 -140 -130 -85 C-185 -65 -185 10 -145 30 C-150 85 -85 120 -45 95 C-30 115 -10 112 0 95 C10 112 30 115 45 95 C85 120 150 85 145 30 C185 10 185 -65 130 -85 C125 -140 50 -165 0 -120 Z"
      fill="#FF9EB0"
    />
    <path
      d="M0 -112 V90 M-128 -80 Q-80 -90 -72 -50 M-142 26 Q-100 20 -92 -14 M-46 92 Q-56 50 -28 36 M128 -80 Q80 -90 72 -50 M142 26 Q100 20 92 -14 M46 92 Q56 50 28 36"
      stroke="#D9667F" strokeWidth={11} fill="none" strokeLinecap="round"
    />
  </g>
);

export const Balao = ({texto, cor = '#fff', tamanho = 64, ponta}: {texto: string; cor?: string; tamanho?: number; ponta?: Ponto}) => {
  const l = texto.length * tamanho * 0.64 + 60;
  const a = tamanho * 1.7;
  return (
    <g>
      {ponta ? (
        <path d={`M${-l / 2 + 20} -20 L${ponta[0]} ${ponta[1]} L${-l / 2 + 20} 30 Z`} fill={cor} />
      ) : (
        <path d={`M-20 ${a / 2 - 6} L-46 ${a / 2 + 44} L30 ${a / 2 - 6} Z`} fill={cor} />
      )}
      <rect x={-l / 2} y={-a / 2} width={l} height={a} rx={a / 2.6} fill={cor} />
      <text textAnchor="middle" y={tamanho * 0.35} fontSize={tamanho} fontWeight={800} fontFamily="Poppins" fill={TINTA}>
        {texto}
      </text>
    </g>
  );
};

/** Explosão de grito. */
export const Grito = ({texto}: {texto: string}) => {
  const pontas = Array.from({length: 32}, (_, i) => {
    const a = (i / 32) * Math.PI * 2;
    const r = i % 2 ? 0.8 : 1;
    return `${Math.cos(a) * 470 * r},${Math.sin(a) * 300 * r}`;
  }).join(' ');
  return (
    <g>
      <polygon points={pontas} fill="#E5383B" stroke="#fff" strokeWidth={14} strokeLinejoin="round" />
      <text textAnchor="middle" y={Math.min(230, 920 / texto.length) * 0.355} fontSize={Math.min(230, 920 / texto.length)} fontWeight={800} fontFamily="Poppins" fill="#fff">
        {texto}
      </text>
    </g>
  );
};

type PessoaProps = {
  tipo: 'thales' | 'mae' | 'menina';
  t: number;
  olhar?: Ponto;
  /** Graus: positivo = preocupada, negativo = brava. */
  sobrancelha?: number;
  boca?: Boca;
  maoE?: Ponto;
  maoD?: Ponto;
  naMaoD?: ReactNode;
  /** 0 = em pé, 1 = ajoelhada. */
  ajoelhar?: number;
  /** Fase do passo; undefined = parada. */
  passo?: number;
  descalco?: boolean;
  mochila?: boolean;
  olhosFechados?: boolean;
  visual?: {pele?: string; sombra?: string; camisa?: string; calca?: string; cabelo?: string};
  /** Calçado de cada pé: [esquerdo, direito] na tela. */
  pes?: [ReactNode, ReactNode];
  sentar?: number;
  marejado?: boolean;
  pisca?: boolean;
  /** Quantas bolinhas de catapora aparecem no rosto (0 a 14). */
  bolinhas?: number;
  /** Veia saltada na testa: 0 a 1. */
  veia?: number;
};

const LUGARES: Ponto[] = [[-74, 14], [70, -22], [-14, -46], [40, 74], [-52, 72], [0, 34], [86, 30], [-88, -22], [18, -58], [-24, 88], [64, 56], [-44, -52], [10, 92], [-68, 48]];
export const Bolinha = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}><circle r={11} fill="#E5484D" /><circle cx={-3} cy={-3} r={4} fill="#FFB3A7" /></g>
);

export const Meia = ({dedo, pele = PELE}: {dedo?: boolean; pele?: string}) => (
  <>
    <rect x={-22} y={-66} width={44} height={56} rx={10} fill="#fff" />
    <rect x={-26} y={-34} width={66} height={34} rx={16} fill="#fff" />
    <path d="M-22 -52 H22" stroke="#3A86FF" strokeWidth={8} />
    {dedo && <circle cx={34} cy={-14} r={9} fill={pele} />}
  </>
);

export const Sandalia = () => (
  <>
    <path d="M-22 -40 H20 Q50 -30 54 -12 H-24 Z" fill={PELE} />
    <rect x={-32} y={-12} width={92} height={12} rx={6} fill="#6B4423" />
    <path d="M-20 -12 L-6 -40 M16 -12 L32 -34 M-20 -36 H4" stroke="#B5533C" strokeWidth={9} strokeLinecap="round" />
  </>
);

/** Pantufa de coelho. */
export const Pantufa = () => (
  <>
    <path d="M8 -52 Q-6 -112 14 -110 Q30 -104 24 -52 Z M30 -50 Q40 -106 56 -96 Q66 -84 42 -44 Z" fill="#FF9EC4" />
    <path d="M12 -58 Q4 -98 15 -98 M36 -54 Q46 -90 52 -86" stroke="#FFD6E6" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-36 0 V-40 Q-34 -62 -6 -58 Q34 -66 62 -40 Q82 -18 66 0 Z" fill="#FF9EC4" />
    <ellipse cx={-16} cy={-46} rx={24} ry={11} fill="#E57CA8" />
    <circle cx={32} cy={-34} r={5} fill={TINTA} /><circle cx={54} cy={-30} r={5} fill={TINTA} />
    <circle cx={64} cy={-20} r={6} fill="#fff" /><path d="M-36 -4 H70" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
  </>
);

/** Origem no chão, entre os pés. Criança ≈ 620 de altura, adulta ≈ 910. */
export const Pessoa = ({
  tipo, t, olhar = [0, 0], sobrancelha = 0, boca = 'sorriso', maoE, maoD, naMaoD,
  ajoelhar = 0, passo, descalco, mochila, olhosFechados,
  visual = {}, pes, sentar = 0, marejado, pisca = true, bolinhas = 0, veia = 0,
}: PessoaProps) => {
  const adulta = tipo === 'mae';
  const {pele = PELE, sombra = SOMBRA, cabelo = tipo} = visual;
  const respira = Math.sin(t * 2.4) * 3;
  const quadril = adulta ? mix(-400, -160, ajoelhar) : mix(-190, -46, sentar);
  const ombro = quadril - (adulta ? 250 : 180) + respira;
  const cy = ombro - (adulta ? 122 : 118);
  const meio = adulta ? 84 : 62;
  const rx = adulta ? 98 : 112;
  const camisa = visual.camisa ?? (tipo === 'thales' ? AMARELO : CORAL);
  const calca = visual.calca ?? (adulta ? '#33415C' : tipo === 'thales' ? '#2E6FBB' : '#6A4C93');
  const [ex, ey] = maoE ?? [-(meio + 42), quadril - 10];
  const [dx, dy] = maoD ?? [meio + 42, quadril - 10];
  const braco = (l: 1 | -1, x: number, y: number) => {
    const sx = l * (meio - 6);
    const sy = ombro + 30;
    const cxx = (sx + x) / 2 + l * 34;
    const cyy = (sy + y) / 2 + 20;
    return (
      <g fill="none" strokeLinecap="round">
        <path d={`M${sx} ${sy} Q${cxx} ${cyy} ${x} ${y}`} stroke={pele} strokeWidth={adulta ? 38 : 34} />
        <path
          d={`M${sx} ${sy} Q${mix(sx, cxx, 0.45)} ${mix(sy, cyy, 0.45)} ${mix(mix(sx, cxx, 0.45), mix(cxx, x, 0.45), 0.45)} ${mix(mix(sy, cyy, 0.45), mix(cyy, y, 0.45), 0.45)}`}
          stroke={camisa} strokeWidth={adulta ? 50 : 46}
        />
        <circle cx={x} cy={y} r={adulta ? 25 : 23} fill={pele} />
        {bolinhas > 4 && <circle cx={x + 4} cy={y - 2} r={7} fill="#E5484D" />}
        {bolinhas > 6 && <circle cx={(sx + 2 * cxx + 5 * x) / 8} cy={(sy + 2 * cyy + 5 * y) / 8} r={7} fill="#E5484D" />}
      </g>
    );
  };
  const pe = (l: 1 | -1) =>
    pes?.[l === -1 ? 0 : 1] ??
    (descalco ? <Meia dedo={l === 1} pele={pele} /> : <Tenis cor={adulta ? '#7B2D3B' : tipo === 'thales' ? (l === -1 ? '#E5383B' : '#3A86FF') : '#fff'} />);
  const pernaSentada = (l: 1 | -1) => (
    <g key={l}>
      <path d={`M${l * 30} ${quadril + 14} L${l * 118} -26`} stroke={pele} strokeWidth={38} strokeLinecap="round" />
      <path d={`M${l * 30} ${quadril + 14} L${l * 72} -30`} stroke={calca} strokeWidth={60} strokeLinecap="round" />
      <g transform={`translate(${l * 136} -4) rotate(${l * -24}) scale(${l * 0.95} 0.95)`}>{pe(l)}</g>
    </g>
  );
  const perna = (l: 1 | -1) => {
    const giro = passo === undefined ? 0 : Math.sin(passo) * 26 * l;
    const x = l * (adulta ? 40 : 34);
    return (
      <g transform={`rotate(${giro} ${x} ${quadril})`}>
        <path d={`M${x} ${quadril} V-34`} stroke={adulta ? calca : PELE} strokeWidth={adulta ? 60 : 38} strokeLinecap="round" />
        {!adulta && <path d={`M${x} ${quadril} V${quadril + 58}`} stroke={calca} strokeWidth={62} strokeLinecap="round" />}
        <g transform={`translate(${x} 0) scale(${l * 0.95} 0.95)`}>
          {pe(l)}
        </g>
      </g>
    );
  };
  const arco = (de: number, ate: number, n: number, raio: number, r: number) =>
    Array.from({length: n}, (_, i) => {
      const a = ((de + ((ate - de) * i) / (n - 1)) * Math.PI) / 180;
      return <circle key={i} cx={Math.cos(a) * raio} cy={Math.sin(a) * raio} r={r} fill={CABELO} />;
    });
  const piscando = olhosFechados || (pisca && t % 2.9 > 2.78);
  const [ox, oy] = olhar;

  return (
    <g>
      {ajoelhar > 0.5 ? (
        <path d={`M-70 ${quadril} H70 L128 -40 Q132 0 96 0 H-96 Q-132 0 -128 -40 Z`} fill={calca} />
      ) : (
        sentar > 0.5 ? <>{pernaSentada(-1)}{pernaSentada(1)}</> : <>{perna(-1)}{perna(1)}</>
      )}
      {cabelo === 'mae' && <g transform={`translate(0 ${cy})`}>{arco(140, 400, 11, 104, 50)}</g>}
      {cabelo === 'liso' && <rect x={-122} y={cy - 116} width={244} height={300} rx={100} fill={CABELO} />}
      {cabelo === 'coque' && <circle cx={0} cy={cy - 138} r={56} fill={CABELO} />}
      {mochila && <rect x={-meio - 26} y={ombro + 6} width={meio * 2 + 52} height={176} rx={40} fill="#E5383B" />}
      <rect x={-22} y={ombro - 40} width={44} height={60} fill={sombra} />
      <path
        d={`M${-meio} ${ombro + 40} Q${-meio} ${ombro} ${-meio + 40} ${ombro} H${meio - 40} Q${meio} ${ombro} ${meio} ${ombro + 40} L${meio + 6} ${quadril + 20} H${-meio - 6} Z`}
        fill={camisa}
      />
      {tipo === 'thales' && (
        <g transform={`translate(22 ${ombro + 122})`}>
          <g transform="translate(-36 38) scale(0.5)"><Dino soCabeca /></g>
          <path d="M-34 -18 H34 V24 Q34 38 20 38 H-20 Q-34 38 -34 24 Z" fill="#E8B420" />
        </g>
      )}
      {mochila && [-1, 1].map((l) => (
        <path key={l} d={`M${l * 40} ${ombro + 4} V${ombro + 118}`} stroke="#B3262B" strokeWidth={16} strokeLinecap="round" />
      ))}
      {braco(-1, ex, ey)}
      <g transform={`translate(${dx} ${dy})`}>{naMaoD}</g>
      {braco(1, dx, dy)}
      <g transform={`translate(${ox * 5} ${cy}) rotate(${ox * 3})`}>
        <circle cx={-rx} cy={10} r={22} fill={sombra} />
        <circle cx={rx} cy={10} r={22} fill={sombra} />
        <ellipse rx={rx} ry={adulta ? 104 : 106} fill={pele} />
        {cabelo === 'thales' && arco(198, 342, 8, 104, 36)}
        {cabelo === 'mae' && arco(196, 344, 8, 98, 36)}
        {(cabelo === 'liso' || cabelo === 'coque') && <path d="M-100 -20 Q-110 -120 0 -118 Q110 -120 100 -20 Q70 -78 10 -78 Q-60 -74 -100 -20 Z" fill={CABELO} />}
        {cabelo === 'quepe' && (
          <>
            <path d="M-98 -34 Q-104 -70 -84 -76 H84 Q104 -70 98 -34 Z" fill="#9A9A9A" />
            <path d="M-108 -58 Q-116 -140 0 -142 Q116 -140 108 -58 Z" fill="#23395B" /><path d="M-112 -62 H112 Q84 -34 0 -34 Q-84 -34 -112 -62 Z" fill="#14233A" />
            <circle cx={0} cy={-92} r={17} fill={AMARELO} />
          </>
        )}
        {cabelo === 'turbante' && (
          <>
            <path d="M-108 -26 Q-128 -150 0 -164 Q128 -150 108 -26 Q60 -74 0 -74 Q-60 -74 -108 -26 Z" fill="#fff" />
            <path d="M-100 -60 Q0 -130 100 -60 M-86 -100 Q0 -160 86 -100" stroke="#D9E2EA" strokeWidth={8} fill="none" />
            <path d="M-8 -150 Q-70 -214 -58 -146 Z M8 -150 Q70 -214 58 -146 Z" fill="#fff" />
          </>
        )}
        {cabelo === 'menina' && (
          <>
            {arco(200, 340, 9, 98, 28)}
            {[-1, 1].map((l) => (
              <g key={l}>
                <circle cx={l * 122} cy={-84} r={56} fill={CABELO} />
                <circle cx={l * 88} cy={-62} r={17} fill={AMARELO} />
              </g>
            ))}
          </>
        )}
        {adulta && cabelo !== 'quepe' && [-1, 1].map((l) => <circle key={l} cx={l * 98} cy={44} r={13} fill={AMARELO} />)}
        <ellipse cx={-62} cy={42} rx={18} ry={11} fill="#D9785A" opacity={0.6} />
        <ellipse cx={62} cy={42} rx={18} ry={11} fill="#D9785A" opacity={0.6} />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 38} 8)`}>
            {piscando ? (
              <path d={olhosFechados ? 'M-20 8 Q0 -16 20 8' : 'M-20 2 Q0 12 20 2'} stroke={TINTA} strokeWidth={7} fill="none" strokeLinecap="round" />
            ) : (
              <>
                <ellipse rx={22} ry={26} fill="#fff" />
                <circle cx={ox * 9} cy={oy * 11} r={14} fill={TINTA} />
                <circle cx={ox * 9 + 5} cy={oy * 11 - 5} r={5} fill="#fff" />
                {marejado && <path d="M-19 13 Q0 40 19 13 Q0 22 -19 13 Z" fill="#7FD1F5" />}
              </>
            )}
            <path
              d="M-20 -40 H20" stroke={CABELO} strokeWidth={10} strokeLinecap="round"
              transform={`rotate(${l * sobrancelha} 0 -40)`}
            />
          </g>
        ))}
        {veia > 0 && <path d="M34 -74 q16 10 8 22 q-6 10 8 18 M50 -60 q12 -2 18 8" stroke="#8E2F4F" strokeWidth={5 + veia * 6} fill="none" strokeLinecap="round" />}
        {LUGARES.slice(0, Math.ceil(bolinhas)).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Bolinha s={Math.min(1, bolinhas - i)} /></g>)}
        {boca === 'sorriso' && <path d="M-28 54 Q0 82 28 54" stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" />}
        {boca === 'triste' && <path d="M-22 70 Q0 50 22 70" stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" />}
        {boca === 'riso' && <path d="M-34 48 H34 Q30 92 0 92 Q-30 92 -34 48 Z" fill="#6B1F24" />}
        {boca === 'riso' && <path d="M-30 50 H30 V60 H-30 Z" fill="#fff" />}
        {boca === 'reta' && <path d="M-18 63 H18" stroke={TINTA} strokeWidth={8} strokeLinecap="round" />}
        {boca === 'segura' && <path d="M-30 62 q8 -12 15 0 t15 0 t15 0 t15 0" stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" />}
        {boca === 'ziper' && <path d="M-34 62 H34 M-24 54 V70 M-12 54 V70 M0 54 V70 M12 54 V70 M24 54 V70" stroke="#5B6670" strokeWidth={6} strokeLinecap="round" />}
        {boca === 'aberta' && <ellipse cy={64} rx={20} ry={22} fill="#6B1F24" />}
      </g>
    </g>
  );
};

/** Origem no chão; anda para a direita. */
export const Formiga = ({t, parada, pao = 1}: {t: number; parada?: boolean; pao?: number}) => (
  <g>
    {pao > 0 && (
      <g transform={`translate(4 -82) rotate(${parada ? 0 : Math.sin(t * 12) * 4}) scale(${pao})`}>
        <path d="M-92 0 V-78 Q-118 -92 -108 -122 Q-96 -146 -60 -142 H60 Q96 -146 108 -122 Q118 -92 92 -78 V0 Z" fill="#C98A45" />
        <path d="M-76 -14 V-84 Q-98 -96 -90 -114 Q-82 -128 -56 -126 H56 Q82 -128 90 -114 Q98 -96 76 -84 V-14 Z" fill="#F6DCA6" />
        {[[-40, -90], [22, -60], [48, -98], [-24, -40]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="#E3BF7D" />)}
      </g>
    )}
    <g stroke={TINTA} strokeWidth={7} strokeLinecap="round" fill="none">
      {[-34, -4, 26].map((x, i) => {
        const p = parada ? 0 : Math.sin(t * 26 + i * 2.1) * 11;
        return <path key={x} d={`M${x} -36 L${x - 10 + p} -18 L${x - 2 + p * 1.4} 0 M${x + 8} -36 L${x + 16 - p} -18 L${x + 22 - p * 1.4} 0`} />;
      })}
      <path d="M-14 -54 L-26 -86 M16 -54 L28 -86" />
      <path d="M72 -64 Q80 -92 98 -94 M82 -60 Q98 -80 114 -76" strokeWidth={5} />
    </g>
    <ellipse cx={-48} cy={-44} rx={38} ry={25} fill="#4A2A20" />
    <ellipse cx={8} cy={-44} rx={27} ry={19} fill="#4A2A20" />
    <circle cx={64} cy={-46} r={27} fill="#4A2A20" />
    <circle cx={72} cy={-52} r={10} fill="#fff" />
    <circle cx={75} cy={-52} r={5} fill={TINTA} />
    <path d="M68 -32 Q76 -26 84 -34" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** Fogo em volta de uma cabeça; origem no centro dela. */
export const Fogo = ({t, forca = 1}: {t: number; forca?: number}) => (
  <g>
    {['#E5383B', '#FF9F1C', AMARELO].map((cor, c) =>
      Array.from({length: 9}, (_, i) => {
        const g = -96 + i * 24;
        const h = (250 - c * 52) * forca * (0.86 + 0.18 * Math.sin(t * 17 + i * 2.3 + c));
        return <path key={`${c}${i}`} transform={`rotate(${g})`} d={`M-46 -60 Q-50 ${-h * 0.6} ${Math.sin(t * 9 + i) * 14} ${-h} Q50 ${-h * 0.6} 46 -60 Z`} fill={cor} />;
      }),
    )}
  </g>
);
