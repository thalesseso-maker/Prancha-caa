import type {ReactNode} from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {AMARELO} from './Desenhos';
import {TextoDaTela, useFonte, type Legendas, type Palavra} from './Narracao';

export type Roteiro = Legendas & {cenas: number[]};

export const CHAO = 1190;

export type CenaProps = {
  /** Segundos desde o começo da cena. */
  t: number;
  /** Segundo, dentro da cena, em que a palavra é dita (vez = 1ª, 2ª...). */
  em: (palavra: string, vez?: number) => number;
};

export const rampa = (t: number, de: number, dur = 0.35) =>
  interpolate(t, [de, de + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const salto = (t: number, de: number) =>
  spring({frame: (t - de) * 30, fps: 30, config: {damping: 11, stiffness: 190}});

export const Em = ({x, y, s = 1, r = 0, o = 1, children}: {x: number; y: number; s?: number; r?: number; o?: number; children: ReactNode}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>{children}</g>
);

export const Texto = ({x, y, tam, cor = '#fff', children}: {x: number; y: number; tam: number; cor?: string; children: string}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={tam} fill={cor}>{children}</text>
);

export const Coracao = ({cor}: {cor: string}) => (
  <path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" fill={cor} />
);

const chave = (s: string) => s.toLowerCase().replace(/[^\p{L}]/gu, '');

export type Quadro = {Cena: (p: CenaProps) => ReactNode; fundo: string; chao: string};

/** Junta narração, cenas desenhadas e legendas. `fecho` aparece depois da última fala. */
export const Episodio = ({duracao, telas, cenas, quadros, fecho, respiro = 0}: Roteiro & {quadros: Quadro[]; fecho?: ReactNode; respiro?: number}) => {
  useFonte();
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const n = Math.max(0, cenas.findLastIndex((c) => t >= c));
  const inicio = cenas[n] ?? 0;
  const palavras: Palavra[] = telas
    .flatMap((x) => x.palavras)
    .filter((p) => p.inicio >= inicio && p.inicio < (cenas[n + 1] ?? Infinity));
  const em = (alvo: string, vez = 1) => {
    const p = palavras.filter((x) => chave(x.texto) === alvo)[vez - 1];
    if (!p) throw new Error(`Palavra "${alvo}" não está na cena ${n + 1}`);
    return p.inicio - inicio;
  };
  const {Cena, fundo, chao} = quadros[n];
  const inicios = telas.map((x, i) => (i === 0 ? 0 : x.palavras[0].inicio));
  const tela = inicios.findLastIndex((x) => t >= x);
  const entrada = n === 0 ? 1 : spring({frame: (t - inicio) * fps, fps, config: {damping: 18, stiffness: 200}});

  const noFecho = fecho !== undefined && t > duracao + respiro;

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
      {noFecho && fecho}
      {tela >= 0 && !noFecho && <TextoDaTela key={tela} tela={telas[tela]} inicio={tela === 0 ? -1 : inicios[tela]} topo={940} letra={84} />}
    </AbsoluteFill>
  );
};
