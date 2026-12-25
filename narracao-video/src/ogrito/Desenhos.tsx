import type {ReactNode} from 'react';

const PELE = '#B06F45';
const SOMBRA = '#935733';
const CABELO = '#2B1A14';
const TINTA = '#231815';
export const AMARELO = '#FFD23F';
export const CORAL = '#FF7A66';
export const VERDE = '#6CCB5F';

type Ponto = [number, number];
type Boca = 'sorriso' | 'aberta' | 'triste' | 'reta';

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

export const Balao = ({texto, cor = '#fff', tamanho = 64}: {texto: string; cor?: string; tamanho?: number}) => {
  const l = texto.length * tamanho * 0.64 + 60;
  const a = tamanho * 1.7;
  return (
    <g>
      <path d={`M-20 ${a / 2 - 6} L-46 ${a / 2 + 44} L30 ${a / 2 - 6} Z`} fill={cor} />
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
      <text textAnchor="middle" y={82} fontSize={230} fontWeight={800} fontFamily="Poppins" fill="#fff">
        {texto}
      </text>
    </g>
  );
};

type PessoaProps = {
  tipo: 'teo' | 'mae' | 'menina';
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
};

/** Origem no chão, entre os pés. Criança ≈ 620 de altura, adulta ≈ 910. */
export const Pessoa = ({
  tipo, t, olhar = [0, 0], sobrancelha = 0, boca = 'sorriso', maoE, maoD, naMaoD,
  ajoelhar = 0, passo, descalco,
}: PessoaProps) => {
  const adulta = tipo === 'mae';
  const respira = Math.sin(t * 2.4) * 3;
  const quadril = adulta ? mix(-400, -160, ajoelhar) : -190;
  const ombro = quadril - (adulta ? 250 : 180) + respira;
  const cy = ombro - (adulta ? 122 : 118);
  const meio = adulta ? 84 : 62;
  const rx = adulta ? 98 : 112;
  const camisa = tipo === 'teo' ? AMARELO : CORAL;
  const calca = adulta ? '#33415C' : tipo === 'teo' ? '#2E6FBB' : '#6A4C93';
  const [ex, ey] = maoE ?? [-(meio + 42), quadril - 10];
  const [dx, dy] = maoD ?? [meio + 42, quadril - 10];
  const braco = (l: 1 | -1, x: number, y: number) => {
    const sx = l * (meio - 6);
    const sy = ombro + 30;
    const cxx = (sx + x) / 2 + l * 34;
    const cyy = (sy + y) / 2 + 20;
    return (
      <g fill="none" strokeLinecap="round">
        <path d={`M${sx} ${sy} Q${cxx} ${cyy} ${x} ${y}`} stroke={PELE} strokeWidth={adulta ? 38 : 34} />
        <path
          d={`M${sx} ${sy} Q${mix(sx, cxx, 0.45)} ${mix(sy, cyy, 0.45)} ${mix(mix(sx, cxx, 0.45), mix(cxx, x, 0.45), 0.45)} ${mix(mix(sy, cyy, 0.45), mix(cyy, y, 0.45), 0.45)}`}
          stroke={camisa} strokeWidth={adulta ? 50 : 46}
        />
        <circle cx={x} cy={y} r={adulta ? 25 : 23} fill={PELE} />
      </g>
    );
  };
  const perna = (l: 1 | -1) => {
    const giro = passo === undefined ? 0 : Math.sin(passo) * 26 * l;
    const x = l * (adulta ? 40 : 34);
    const cor = l === -1 ? '#E5383B' : '#3A86FF';
    return (
      <g transform={`rotate(${giro} ${x} ${quadril})`}>
        <path d={`M${x} ${quadril} V-34`} stroke={adulta ? calca : PELE} strokeWidth={adulta ? 60 : 38} strokeLinecap="round" />
        {!adulta && <path d={`M${x} ${quadril} V${quadril + 58}`} stroke={calca} strokeWidth={62} strokeLinecap="round" />}
        <g transform={`translate(${x} 0) scale(${l * 0.95} 0.95)`}>
          {descalco ? (
            <rect x={-26} y={-34} width={66} height={34} rx={16} fill="#fff" />
          ) : (
            <Tenis cor={adulta ? '#7B2D3B' : tipo === 'teo' ? cor : '#fff'} />
          )}
        </g>
      </g>
    );
  };
  const arco = (de: number, ate: number, n: number, raio: number, r: number) =>
    Array.from({length: n}, (_, i) => {
      const a = ((de + ((ate - de) * i) / (n - 1)) * Math.PI) / 180;
      return <circle key={i} cx={Math.cos(a) * raio} cy={Math.sin(a) * raio} r={r} fill={CABELO} />;
    });
  const piscando = t % 2.9 > 2.78;
  const [ox, oy] = olhar;

  return (
    <g>
      {ajoelhar > 0.5 ? (
        <path d={`M-70 ${quadril} H70 L128 -40 Q132 0 96 0 H-96 Q-132 0 -128 -40 Z`} fill={calca} />
      ) : (
        <>{perna(-1)}{perna(1)}</>
      )}
      {adulta && <g transform={`translate(0 ${cy})`}>{arco(140, 400, 11, 104, 50)}</g>}
      <rect x={-22} y={ombro - 40} width={44} height={60} fill={SOMBRA} />
      <path
        d={`M${-meio} ${ombro + 40} Q${-meio} ${ombro} ${-meio + 40} ${ombro} H${meio - 40} Q${meio} ${ombro} ${meio} ${ombro + 40} L${meio + 6} ${quadril + 20} H${-meio - 6} Z`}
        fill={camisa}
      />
      {tipo === 'teo' && (
        <g transform={`translate(22 ${ombro + 122})`}>
          <g transform="translate(-36 38) scale(0.5)"><Dino soCabeca /></g>
          <path d="M-34 -18 H34 V24 Q34 38 20 38 H-20 Q-34 38 -34 24 Z" fill="#E8B420" />
        </g>
      )}
      {braco(-1, ex, ey)}
      <g transform={`translate(${dx} ${dy})`}>{naMaoD}</g>
      {braco(1, dx, dy)}
      <g transform={`translate(${ox * 5} ${cy}) rotate(${ox * 3})`}>
        <circle cx={-rx} cy={10} r={22} fill={SOMBRA} />
        <circle cx={rx} cy={10} r={22} fill={SOMBRA} />
        <ellipse rx={rx} ry={adulta ? 104 : 106} fill={PELE} />
        {tipo === 'teo' && arco(198, 342, 8, 104, 36)}
        {tipo === 'mae' && arco(196, 344, 8, 98, 36)}
        {tipo === 'menina' && (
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
        {adulta && [-1, 1].map((l) => <circle key={l} cx={l * 98} cy={44} r={13} fill={AMARELO} />)}
        <ellipse cx={-62} cy={42} rx={18} ry={11} fill="#D9785A" opacity={0.6} />
        <ellipse cx={62} cy={42} rx={18} ry={11} fill="#D9785A" opacity={0.6} />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 38} 8)`}>
            {piscando ? (
              <path d="M-20 2 Q0 12 20 2" stroke={TINTA} strokeWidth={7} fill="none" strokeLinecap="round" />
            ) : (
              <>
                <ellipse rx={22} ry={26} fill="#fff" />
                <circle cx={ox * 9} cy={oy * 11} r={14} fill={TINTA} />
                <circle cx={ox * 9 + 5} cy={oy * 11 - 5} r={5} fill="#fff" />
              </>
            )}
            <path
              d="M-20 -40 H20" stroke={CABELO} strokeWidth={10} strokeLinecap="round"
              transform={`rotate(${l * sobrancelha} 0 -40)`}
            />
          </g>
        ))}
        {boca === 'sorriso' && <path d="M-28 54 Q0 82 28 54" stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" />}
        {boca === 'triste' && <path d="M-22 70 Q0 50 22 70" stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" />}
        {boca === 'reta' && <path d="M-18 63 H18" stroke={TINTA} strokeWidth={8} strokeLinecap="round" />}
        {boca === 'aberta' && <ellipse cy={64} rx={20} ry={22} fill="#6B1F24" />}
      </g>
    </g>
  );
};
