import {AMARELO, Formiga} from '../Desenhos';
import {Em} from '../Episodio';

export const FormigaNaRede = ({t}: {t: number}) => (
  <>
    <rect x={-300} y={-215} width={600} height={400} rx={110} fill="#CFE6F7" />
          <circle cx={205} cy={-130} r={38} fill={AMARELO} />
          <path d="M-215 150 V-90 M215 150 V-60" stroke="#8A5A2B" strokeWidth={18} strokeLinecap="round" />
          <g transform={`rotate(${Math.sin(t * 2.6) * 4} 0 -90)`}>
            <Em x={-6} y={118} r={-7} s={1.35}><Formiga t={t} parada pao={0} /><path d="M52 -62 H92 V-52 Q82 -40 72 -52 Q62 -40 52 -52 Z" fill="#231815" /></Em>
            <path d="M-215 -70 Q0 190 215 -45 Q0 118 -215 -70 Z" fill="#E5383B" />
            <path d="M-150 14 L-138 -6 M-80 66 L-72 40 M80 66 L74 42 M150 20 L140 0" stroke={AMARELO} strokeWidth={10} />
          </g>
          <Em x={150} y={130}><circle r={34} fill="#3FA34D" /><ellipse cy={-24} rx={22} ry={8} fill="#fff" /><path d="M4 -26 L20 -66" stroke="#E5383B" strokeWidth={7} strokeLinecap="round" /></Em>
  </>
);
