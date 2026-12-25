import type {ReactNode} from 'react';
import {interpolate} from 'remotion';
import {AMARELO, Balao, CORAL, Fogo, Formiga, Grito, Pessoa, Tenis} from '../Desenhos';
import {CHAO, Em, Episodio, rampa, salto, Texto, type CenaProps, type Quadro, type Roteiro} from '../Episodio';

const Fundo = ({cor, o = 1}: {cor: string; o?: number}) => (
  <rect x={-100} y={-100} width={1280} height={CHAO + 70} fill={cor} opacity={o} />
);

const Placa = ({x, y, nome, detalhe, s}: {x: number; y: number; nome: string; detalhe: string; s: number}) => (
  <Em x={x} y={y} s={s}>
    <rect x={-170} y={-68} width={340} height={136} rx={30} fill={AMARELO} />
    <Texto x={0} y={0} tam={62} cor="#231815">{nome}</Texto>
    <Texto x={0} y={46} tam={36} cor="#231815">{detalhe}</Texto>
  </Em>
);

const Lancheira = () => (
  <g transform="translate(0 20)">
    <path d="M-26 0 Q0 -40 26 0" stroke="#fff" strokeWidth={10} fill="none" />
    <rect x={-48} y={-4} width={96} height={70} rx={14} fill="#3A86FF" />
    <rect x={-48} y={22} width={96} height={10} fill="#fff" />
  </g>
);

const Escola = () => (
  <g>
    <circle cx={910} cy={190} r={70} fill={AMARELO} />
    <rect x={150} y={420} width={780} height={760} fill="#E9B872" />
    <path d="M110 430 L540 230 L970 430 Z" fill="#B5533C" />
    {[230, 700].map((x) => [520, 740].map((y) => <rect key={`${x}${y}`} x={x} y={y} width={150} height={130} rx={12} fill="#8ECAE6" />))}
    <rect x={455} y={760} width={170} height={420} rx={14} fill="#7A4B2A" />
    <rect x={310} y={330} width={460} height={110} rx={20} fill="#fff" />
    <Texto x={540} y={410} tam={74} cor="#231815">ESCOLA</Texto>
    <g stroke="#2B4C5F" strokeWidth={16} strokeLinecap="round">
      {[-40, 20, 80, 140, 200, 880, 940, 1000, 1060, 1120].map((x) => <path key={x} d={`M${x} 900 V1190`} />)}
      <path d="M-60 950 H215 M865 950 H1140" />
    </g>
  </g>
);

// 1. Dois volumes.
const Volumes = ({t, em}: CenaProps) => {
  const fogo = em('incêndio');
  const aceso = t >= fogo;
  const treme = aceso ? 9 : 0;
  const nivel = aceso ? 12 : t >= em('desligada') ? 0 : t >= em('dois') ? 3 : 1;
  return (
    <>
      <Fundo cor="#8E1B1B" o={rampa(t, fogo, 0.12)} />
      <g transform={`translate(${Math.sin(t * 80) * treme} ${Math.cos(t * 67) * treme})`}>
        <Em x={540} y={CHAO + 390} s={1.35}>
          {aceso && <Em x={0} y={-790} s={salto(t, fogo)}><Fogo t={t} /></Em>}
          <Pessoa
            tipo="mae" t={aceso ? 0 : t} boca={aceso ? 'riso' : 'reta'} sobrancelha={aceso ? -26 : 0}
            olhar={aceso ? [0, 0] : [0, 0.5]} maoE={aceso ? [-185, -720] : undefined} maoD={aceso ? [185, -720] : undefined}
          />
        </Em>
        {!aceso && <Placa x={830} y={1030} nome="Claudia" detalhe="minha mãe" s={salto(t, 0.25)} />}
        <Texto x={540} y={110} tam={46}>VOLUME</Texto>
        {Array.from({length: 12}, (_, i) => (
          <rect key={i} x={186 + i * 60} y={135} width={46} height={64} rx={10} fill={i < nivel ? (aceso ? AMARELO : '#fff') : '#00000055'} />
        ))}
      </g>
    </>
  );
};

const Quarto = ({children}: {children?: ReactNode}) => (
  <>
    <rect x={800} y={560} width={250} height={620} rx={12} fill="#7A4B2A" />
    <circle cx={835} cy={880} r={13} fill={AMARELO} />
    <ellipse cx={440} cy={CHAO + 2} rx={330} ry={24} fill="#ffffff" opacity={0.16} />
    {children}
  </>
);

// 2. Sete da manhã.
const SeteHoras = ({t, em}: CenaProps) => {
  const pede = em('thales');
  const responde = em('já');
  const fala = t >= pede && t < responde;
  return (
    <Quarto>
      <Em x={540} y={240} r={t < 1.2 ? Math.sin(t * 60) * 7 : 0}>
        <circle cx={-62} cy={-104} r={36} fill="#E5383B" /><circle cx={62} cy={-104} r={36} fill="#E5383B" />
        <circle r={118} fill="#fff" stroke="#E5383B" strokeWidth={18} />
        <path d="M0 0 V-84 M0 0 L-28 48" stroke="#231815" strokeWidth={13} strokeLinecap="round" />
      </Em>
      <Em x={250} y={CHAO}>
        <Pessoa
          tipo="mae" t={t} olhar={[0.9, 0.5]} boca={fala ? (Math.sin(t * 22) > 0 ? 'aberta' : 'reta') : 'reta'}
          sobrancelha={fala ? -8 : 0} maoD={fala ? [230, -560] : undefined}
        />
      </Em>
      <Em x={640} y={CHAO}>
        <Pessoa tipo="thales" t={t + 1} descalco olhar={t >= responde ? [0, 0] : [-0.8, -0.6]} maoD={t >= responde ? [130, -450] : undefined} />
      </Em>
      <Em x={860} y={CHAO + 4} s={1.1}><Tenis cor="#E5383B" /><g transform="translate(86 0)"><Tenis cor="#3A86FF" /></g></Em>
      {t < pede && <Placa x={650} y={490} nome="Thales" detalhe="8 anos" s={salto(t, 0.3)} />}
      {fala && <Em x={745} y={470} s={salto(t, pede)}><Balao texto="Calça o tênis!" tamanho={54} cor={CORAL} ponta={[-335, 0]} /></Em>}
      {t >= responde && <Em x={700} y={480} s={salto(t, responde)}><Balao texto="Já vou!" tamanho={76} /></Em>}
    </Quarto>
  );
};

// 3. No caminho tem uma formiga.
const Caminho = ({t, em}: CenaProps) => {
  const acha = em('formiga') - 0.15;
  const para = acha - 0.45;
  if (t < acha) {
    return (
      <Quarto>
        <Em x={860} y={CHAO + 4} s={1.1}><Tenis cor="#E5383B" /><g transform="translate(86 0)"><Tenis cor="#3A86FF" /></g></Em>
        <Em x={interpolate(t, [0, para], [130, 480], {extrapolateRight: 'clamp'})} y={CHAO}>
          <Pessoa tipo="thales" t={t} descalco passo={t < para ? t * 11 : undefined} olhar={t < para ? [1, 0] : [0.7, 1]} boca={t < para ? 'sorriso' : 'aberta'} />
        </Em>
        <Em x={640 + t * 10} y={CHAO + 6} s={0.2}><Formiga t={t} /></Em>
      </Quarto>
    );
  }
  const pao = em('pão') - 0.1;
  const maior = em('maior');
  return (
    <>
      <Fundo cor="#E0A458" />
      {[180, 480, 780].map((y) => <path key={y} d={`M-100 ${y} H1180`} stroke="#C88B3F" strokeWidth={10} />)}
      <Em x={interpolate(t, [acha, em('ela') + 1], [380, 600], {extrapolateRight: 'clamp'})} y={1060} s={3.1}>
        <Formiga t={t} pao={t < pao ? 0 : salto(t, pao) * (1 + 0.28 * salto(t, maior))} />
      </Em>
      <rect x={-100} y={1060} width={1280} height={200} fill="#B87A33" />
    </>
  );
};

// 4. O desafio do lápis, e os chamados.
const Torcida = ({t, em}: CenaProps) => {
  const chama = em('thales');
  const ja = em('já');
  const grito = em('thales', 2);
  const susto = t >= grito;
  const treme = susto ? 10 + Math.exp(-(t - grito) * 4) * 24 : 0;
  const x = interpolate(t, [0, chama, grito, grito + 1], [170, 520, 760, 800], {extrapolateRight: 'clamp'});
  const sobe = Math.exp(-(((x - 585) / 62) ** 2)) * 66;
  return (
    <g transform={`translate(${Math.sin(t * 80) * treme} ${Math.cos(t * 67) * treme})`}>
      <Fundo cor="#8E1B1B" o={rampa(t, grito, 0.12)} />
      <Em x={540} y={2010} s={2.5}>
        <Pessoa
          tipo="thales" t={susto ? 0 : t} olhar={susto ? [0, -0.9] : [(x - 540) / 400, 0.95]}
          boca={susto ? 'aberta' : x > 640 ? 'sorriso' : 'reta'} sobrancelha={susto ? 20 : 10}
        />
      </Em>
      <rect x={-100} y={1010} width={1280} height={300} fill="#B87A33" />
      <g transform="translate(585 1160)">
        <path d="M-90 -38 H70 L112 -16 L70 6 H-90 Z" fill="#F6DCA6" /><rect x={-150} y={-38} width={200} height={44} fill="#3FA34D" />
        <rect x={-172} y={-38} width={30} height={44} rx={8} fill="#FF9EB0" /><path d="M98 -24 L112 -16 L98 -8 Z" fill="#231815" />
      </g>
      <Em x={x} y={1160 - sobe} r={-((x - 585) / 62) * -sobe * 0.35}><Formiga t={t} /></Em>
      {t >= chama && !susto && <Em x={285} y={250} s={salto(t, chama)}><Balao texto="Thales!" tamanho={84} cor={CORAL} /></Em>}
      {t >= ja && !susto && <Em x={770} y={300} s={salto(t, ja)}><Balao texto="já vou..." tamanho={60} /></Em>}
      {susto && <Em x={540} y={330} s={salto(t, grito) * 0.98} r={-5}><Grito texto="THALES!" /></Em>}
    </g>
  );
};

// 5. De mochila, lancheira e meia.
const Portao = ({t, em}: CenaProps) => {
  const mochila = em('mochila');
  const lanche = em('lancheira');
  const meia = em('meia');
  const k = rampa(t, meia - 0.05, 0.22);
  const z = 1 + k * 1.9;
  return (
    <g transform={`translate(540 ${interpolate(k, [0, 1], [CHAO, 850])}) scale(${z}) translate(-540 ${-CHAO})`}>
      <Escola />
      <rect x={-100} y={CHAO - 30} width={1280} height={500} fill="#5F6B73" />
      <Em x={540} y={CHAO}>
        <Pessoa
          tipo="thales" t={t} descalco mochila olhar={k > 0 ? [0, 1] : [0, 0]} boca={k > 0 ? 'aberta' : 'sorriso'}
          maoE={t >= mochila && t < lanche ? [-46, -330] : undefined}
          maoD={t >= lanche && k === 0 ? [140, -330] : [112, -200]} naMaoD={<Lancheira />}
        />
      </Em>
      {k > 0 && [-150, -115, -65, -30].map((a) => (
        <path key={a} d="M100 0 H140" stroke={AMARELO} strokeWidth={9} strokeLinecap="round" transform={`translate(540 ${CHAO - 10}) rotate(${a}) scale(${salto(t, meia)})`} />
      ))}
    </g>
  );
};

// 6. Como cada um vê o outro.
const Olhares = ({t, em}: CenaProps) => {
  const lerdo = em('lerdo') - 0.1;
  const eu = em('eu');
  const nervosa = em('nervosa') - 0.1;
  return (
    <>
      <Em x={270} y={CHAO}>
        {t >= lerdo && (
          <Em x={-70} y={-150} s={salto(t, lerdo)}>
            <circle r={150} fill="#C77D4A" /><circle r={112} fill="#E0A06B" /><circle cx={6} r={72} fill="#C77D4A" /><circle cx={10} r={36} fill="#E0A06B" />
          </Em>
        )}
        <Pessoa tipo="thales" t={t * 0.6} descalco boca={t >= lerdo ? 'reta' : 'sorriso'} olhar={[0.4, -0.4]} />
        {t >= lerdo && [-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 44} -585) rotate(${l * 12 + Math.sin(t * 2) * 5}) scale(${salto(t, lerdo)})`}>
            <path d="M0 0 V-92" stroke="#E0A06B" strokeWidth={15} strokeLinecap="round" /><circle cy={-98} r={19} fill="#E0A06B" />
          </g>
        ))}
      </Em>
      <rect x={540} y={-100} width={640} height={CHAO + 70} fill="#8E1B1B" />
      <Em x={810} y={CHAO}>
        {t >= nervosa && <Em x={0} y={-790} s={salto(t, nervosa) * 1.08}><Fogo t={t} /></Em>}
        <Pessoa tipo="mae" t={t} boca={t >= nervosa ? 'riso' : 'reta'} sobrancelha={t >= nervosa ? -26 : -6} maoE={[-140, -520]} maoD={[140, -520]} />
      </Em>
      {t < eu && <rect x={540} y={-100} width={640} height={CHAO + 200} fill="#1B1220" opacity={0.88} />}
      {t >= eu && <rect x={-100} y={-100} width={640} height={CHAO + 200} fill="#1B1220" opacity={0.62 * rampa(t, eu, 0.2)} />}
      <rect x={534} y={-100} width={12} height={CHAO + 140} fill="#fff" />
      <Em x={270} y={150} s={salto(t, 0)}><Balao texto="ela vê" tamanho={52} /></Em>
      {t >= eu && <Em x={810} y={110} s={salto(t, eu)}><Balao texto="eu vejo" tamanho={52} /></Em>}
    </>
  );
};

const Calcada = ({children}: {children: ReactNode}) => (
  <>
    <g opacity={0.55}><Escola /></g>
    <rect x={-100} y={CHAO - 30} width={1280} height={200} fill="#5F6B73" />
    {children}
  </>
);

// 7. O riso.
const Riso = ({t, em}: CenaProps) => {
  const olha = em('olhou');
  const riu = em('riu');
  const ri = em('ri');
  const pulo = (de: number) => (t >= de ? -Math.abs(Math.sin((t - de) * 11)) * 16 : 0);
  return (
    <Calcada>
      <Em x={310} y={CHAO + pulo(riu)}>
        <Pessoa tipo="mae" t={t} olhar={t >= olha ? [0.9, 1] : [0.9, 0.2]} boca={t >= riu ? 'riso' : 'reta'} olhosFechados={t >= riu} sobrancelha={t >= riu ? 4 : t >= olha ? 14 : -14} maoD={t >= riu ? [30, -520] : undefined} />
      </Em>
      <Em x={760} y={CHAO + pulo(ri)}>
        <Pessoa tipo="thales" t={t + 1} descalco mochila olhar={[-0.8, -0.7]} boca={t >= ri ? 'riso' : 'reta'} olhosFechados={t >= ri} sobrancelha={t >= ri ? 0 : 14} naMaoD={<Lancheira />} />
      </Em>
      {t >= olha && t < riu && <Em x={760} y={CHAO - 20} s={salto(t, olha)}><ellipse rx={130} ry={60} fill="none" stroke={AMARELO} strokeWidth={10} /></Em>}
    </Calcada>
  );
};

// 8. A formiga conseguiu.
const Conseguiu = ({t, em}: CenaProps) => {
  const diz = em('formiga') - 0.15;
  return (
    <Calcada>
      <Em x={250} y={CHAO}>
        <Pessoa tipo="mae" t={t} olhar={t < diz ? [0.9, 0.5] : [0.3, 1]} boca={t < diz ? 'sorriso' : 'reta'} maoE={t < diz ? undefined : [40, -520]} />
        {t >= diz && <g transform="translate(18 -520) rotate(-20)"><rect x={-13} y={-24} width={26} height={48} rx={6} fill="#231815" /><circle r={17} fill="#fff" /><path d="M0 0 V-10 M0 0 H7" stroke="#231815" strokeWidth={4} /></g>}
      </Em>
      <Em x={740} y={CHAO}>
        <Pessoa tipo="thales" t={t + 1} descalco mochila olhar={[-0.9, -0.8]} boca={Math.sin(t * 20) > 0 && t < em('mãe') + 0.4 ? 'aberta' : 'sorriso'} naMaoD={<Lancheira />} maoE={t >= diz ? [-140, -450] : undefined} />
      </Em>
      {t >= diz && (
        <Em x={720} y={270} s={salto(t, diz)}>
          <circle cx={-10} cy={205} r={22} fill="#fff" /><circle cx={0} cy={250} r={13} fill="#fff" />
          <rect x={-270} y={-200} width={540} height={380} rx={150} fill="#fff" />
          <path d="M-190 130 Q0 -20 190 130 Z" fill="#B87A33" />
          <Em x={0} y={62} s={0.95}><Formiga t={t} parada={t % 0.6 < 0.3} /></Em>
        </Em>
      )}
    </Calcada>
  );
};

// 9. Que formiga?
const Pergunta = ({t}: CenaProps) => {
  const anda = Math.max(0, t - 0.25);
  return (
    <Calcada>
      <rect x={-100} y={-100} width={1280} height={CHAO + 300} fill="#14202B" opacity={0.38 * rampa(t, 0.3, 1.2)} />
      <Em x={250 - anda * 270} y={CHAO}>
        <Pessoa tipo="mae" t={t} olhar={[-1, 0]} boca="reta" passo={anda ? t * 9 : undefined} />
      </Em>
      <Em x={740} y={CHAO}>
        <Pessoa tipo="thales" t={t + 1} descalco mochila olhar={t < 2.3 ? [-1, -0.3] : [-0.5, 1]} boca={t < 2.6 ? 'reta' : 'sorriso'} sobrancelha={t < 2.6 ? 12 : 0} naMaoD={<Lancheira />} />
      </Em>
      <Em x={-60 + Math.max(0, t - 0.9) * 190} y={CHAO + 22} s={0.55}><Formiga t={t} /></Em>
    </Calcada>
  );
};

const QUADROS: Quadro[] = [
  {Cena: Volumes, fundo: '#3D5A73', chao: '#26394A'},
  {Cena: SeteHoras, fundo: '#3E7C8A', chao: '#24505B'},
  {Cena: Caminho, fundo: '#3E7C8A', chao: '#24505B'},
  {Cena: Torcida, fundo: '#3E7C8A', chao: '#24505B'},
  {Cena: Portao, fundo: '#7CC0D8', chao: '#3B454C'},
  {Cena: Olhares, fundo: '#5E8C61', chao: '#262D44'},
  {Cena: Riso, fundo: '#7CC0D8', chao: '#3B454C'},
  {Cena: Conseguiu, fundo: '#7CC0D8', chao: '#3B454C'},
  {Cena: Pergunta, fundo: '#7CC0D8', chao: '#2C353C'},
];

const Fecho = () => (
    <div style={{position: 'absolute', top: 1310, width: 1080, textAlign: 'center', fontFamily: 'Poppins', fontWeight: 800, color: '#fff'}}>
      <div style={{fontSize: 130, lineHeight: 1.1, color: AMARELO}}>Já vou</div>
      <div style={{fontSize: 48, marginTop: 12}}>capítulo 1 de 7</div>
    </div>
);

export const JaVou1 = (props: Roteiro) => <Episodio {...props} quadros={QUADROS} respiro={0.7} fecho={<Fecho />} />;
