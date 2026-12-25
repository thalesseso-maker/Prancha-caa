import '@fontsource/poppins/latin-800.css';
import {useEffect, useState} from 'react';
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type Palavra = {texto: string; inicio: number; fim: number};
export type Tela = {palavras: Palavra[]; fimDeFrase: boolean};
export type Legendas = {duracao: number; telas: Tela[]};

const FUNDOS = ['#14324F', '#4A2359', '#0F4A45', '#6B2A2A'];
const FORMAS = ['#2F6C9E', '#8A4AA3', '#23877D', '#B4553F'];
const DESTAQUE = '#FFD23F';
const LARGURA = 900;

const Formas = ({cor}: {cor: string}) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const formas = [
    {x: -140, y: 90, d: 520, r: '50%', f: 0},
    {x: 740, y: 330, d: 250, r: '28%', f: 2},
    {x: 690, y: 1390, d: 620, r: '50%', f: 4},
    {x: 70, y: 1490, d: 210, r: '28%', f: 1},
  ];
  return (
    <>
      {formas.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: s.x,
            top: s.y,
            width: s.d,
            height: s.d,
            borderRadius: s.r,
            background: cor,
            opacity: 0.55,
            transform: `translate(${Math.sin(t * 0.7 + s.f) * 30}px, ${
              Math.cos(t * 0.6 + s.f) * 40
            }px) rotate(${Math.sin(t * 0.4 + s.f) * 14}deg)`,
          }}
        />
      ))}
    </>
  );
};

export const TextoDaTela = ({
  tela,
  inicio,
  topo = 0,
  letra = 116,
}: {
  tela: Tela;
  inicio: number;
  topo?: number;
  letra?: number;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const entrada = spring({
    frame: frame - inicio * fps,
    fps,
    config: {damping: 16, stiffness: 160},
  });
  // Diminui a letra quando há uma palavra comprida, para nunca cortar.
  const maior = Math.max(...tela.palavras.map((p) => p.texto.length));
  const tamanho = Math.min(letra, LARGURA / (maior * 0.68));

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: topo, height: `calc(100% - ${topo}px)`}}>
      <div
        style={{
          width: LARGURA,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '14px 10px',
          fontFamily: 'Poppins',
          fontWeight: 800,
          fontSize: tamanho,
          lineHeight: 1.2,
          transform: `translateY(${(1 - entrada) * 60}px) scale(${0.92 + entrada * 0.08})`,
          opacity: entrada,
        }}
      >
        {tela.palavras.map((p, i) => {
          const proxima = tela.palavras[i + 1]?.inicio ?? p.fim;
          const ativa = t >= p.inicio && t < Math.max(p.fim, proxima);
          const pulo = spring({
            frame: frame - p.inicio * fps,
            fps,
            config: {damping: 12, stiffness: 220},
          });
          return (
            <span
              key={i}
              style={{
                padding: '0 16px',
                borderRadius: 22,
                color: ativa ? '#1B1B1B' : '#FFFFFF',
                background: ativa ? DESTAQUE : 'transparent',
                opacity: t >= p.inicio ? 1 : 0.4,
                transform: `scale(${ativa ? 0.94 + pulo * 0.08 : 1})`,
              }}
            >
              {p.texto}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const useFonte = () => {
  const [espera] = useState(() => delayRender('Carregando a fonte'));
  useEffect(() => {
    document.fonts.load('800 100px Poppins', 'ação').then((f) => {
      if (f.length === 0) throw new Error('Fonte Poppins não carregou');
      continueRender(espera);
    });
  }, [espera]);
};

export const Narracao = ({duracao, telas}: Legendas) => {
  useFonte();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const inicios = telas.map((tela, i) => (i === 0 ? 0 : tela.palavras[0].inicio));
  const atual = inicios.findLastIndex((inicio) => t >= inicio);

  // A cor do fundo muda a cada frase.
  const cenas = [0];
  telas.forEach((tela, i) => {
    if (tela.fimDeFrase && i + 1 < telas.length) cenas.push(inicios[i + 1]);
  });
  const cena = cenas.findLastIndex((inicio) => t >= inicio);
  const troca = interpolate(t, [cenas[cena], cenas[cena] + 0.4], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const cor = (paleta: string[]) =>
    interpolateColors(
      cena === 0 ? 1 : troca,
      [0, 1],
      [paleta[Math.max(0, cena - 1) % paleta.length], paleta[cena % paleta.length]],
    );

  return (
    <AbsoluteFill style={{background: cor(FUNDOS)}}>
      <Audio src={staticFile('narracao.wav')} />
      <Formas cor={cor(FORMAS)} />
      {atual >= 0 && (
        <TextoDaTela key={atual} tela={telas[atual]} inicio={inicios[atual]} />
      )}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: 14,
          width: `${(t / duracao) * 100}%`,
          background: DESTAQUE,
        }}
      />
    </AbsoluteFill>
  );
};
