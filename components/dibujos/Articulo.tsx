import type { DibujoDeArticulo } from '@/lib/demos'
import AlVer from './AlVer'
import Cuenta from './Cuenta'
import s from './dibujos.module.css'

const AZ = '#001d4a', AM = '#ffb71b', MEDIO = '#5a93b7', CLARO = '#b0d4e7', LUZ = '#ffe5ab'
const demora = (d: number) => ({ '--d': `${d}s` }) as React.CSSProperties

function Hoja({ x, y, nombre, d, giro }: { x: number; y: number; nombre: string; d: number; giro: number }) {
  return (
    <g className={s.cae2} style={demora(d)}>
      <g transform={`translate(${x} ${y}) rotate(${giro} 95 80)`}>
        <path d="M0 0h196v190H0z" fill="#fff" stroke={AZ} strokeWidth="4" />
        <path d="M0 0h196v42H0z" fill={AZ} />
        <text x="14" y="29" fontSize="22" fontWeight="700" fill="#fff">{nombre}</text>
        <path d="M2 76h192M2 110h192M66 42v146M130 42v146" stroke={CLARO} strokeWidth="4" />
      </g>
    </g>
  )
}

const Figura = ({ x, y, color, e = 1 }: { x: number; y: number; color: string; e?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`} fill={color}>
    <path d="M-22 0V-56a22 22 0 0 1 44 0V0z" /><circle cy="-100" r="18" />
  </g>
)

const Versiones = () => (
  <>
    <Hoja x={40} y={50} nombre="Ventas_final" d={0} giro={-5} />
    <Hoja x={184} y={36} nombre="Ventas_final_2" d={0.2} giro={3} />
    <g className={s.cae2} style={demora(0.45)}>
      <g transform="translate(396 26) rotate(6 60 90)">
        <rect width="118" height="214" rx="20" fill={AZ} /><rect x="9" y="9" width="100" height="196" rx="12" fill={AM} />
        <text x="59" y="62" textAnchor="middle" fontSize="22" fontWeight="750" fill={AZ}>La de</text>
        <text x="59" y="88" textAnchor="middle" fontSize="22" fontWeight="750" fill={AZ}>tu socio</text>
        <path d="M24 116h70M24 142h70M24 168h44" stroke={AZ} strokeWidth="7" strokeLinecap="round" />
      </g>
    </g>
  </>
)

const Copias = () => (
  <>
    <path d="M176 122h34M360 122h34" stroke={AZ} strokeWidth="6" strokeLinecap="round" />
    <path d="M200 110l14 12-14 12M384 110l14 12-14 12" stroke={AZ} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g className={s.pasa} style={demora(0)}>
      <path d="M36 70h116a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14H64l-24 22v-22a14 14 0 0 1-14-14V84a14 14 0 0 1 10-14z" fill={AZ} />
      <text x="96" y="124" textAnchor="middle" fontSize="27" fontWeight="800" fill="#fff">3 cajas</text>
    </g>
    <g className={s.pasa} style={demora(0.35)}>
      <path d="M222 50h130v144H222z" fill="#fff" /><path d="M222 84h130M222 134h130M222 166h130" stroke={CLARO} strokeWidth="4" />
      <path d="M232 42v18M254 42v18M276 42v18M298 42v18M320 42v18M342 42v18" stroke={AZ} strokeWidth="5" strokeLinecap="round" />
      <text x="287" y="124" textAnchor="middle" fontSize="27" fontWeight="800" fill={AZ}>3 cajas</text>
    </g>
    <g className={s.pasa} style={demora(0.7)}>
      <path d="M408 50h126v144H408z" fill="#fff" /><path d="M408 50h126v30H408z" fill={MEDIO} />
      <path d="M408 96h126v42H408z" fill={AM} /><path d="M408 166h126" stroke={CLARO} strokeWidth="4" />
      <text x="471" y="126" textAnchor="middle" fontSize="27" fontWeight="800" fill={AZ}>8 cajas</text>
    </g>
  </>
)

const UnaPersona = () => (
  <>
    {[88, 184, 376, 472].map(x => (
      <g key={x}><Figura x={x} y={240} color={CLARO} /><text x={x} y={104} textAnchor="middle" fontSize="42" fontWeight="850" fill={MEDIO}>?</text></g>
    ))}
    <path className={s.aparece} d="M280 26L352 240H208z" fill={LUZ} />
    <Figura x={280} y={240} color={AZ} e={1.12} />
    <path d="M298 160h50v40h-50z" fill={AM} stroke={AZ} strokeWidth="4" /><path d="M298 180h50M323 160v40" stroke={AZ} strokeWidth="3" />
  </>
)

const Conteo = () => (
  <>
    <path d="M36 62h176v132H36z" fill="#fff" /><path d="M36 62h176v36H36z" fill={AZ} />
    <text x="124" y="87" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">La hoja dice</text>
    <text x="124" y="172" textAnchor="middle" fontSize="66" fontWeight="900" fill={AZ}>12</text>
    {Array.from({ length: 12 }, (_, i) => {
      const [x, y] = [262 + (i % 6) * 44, i < 6 ? 64 : 150]
      return i < 7 ? <path key={i} className={s.cae2} style={demora(i * 0.07)} d={`M${x} ${y}h34v44h-34z`} fill={i % 3 ? MEDIO : AM} />
        : <path key={i} d={`M${x + 2} ${y + 2}h30v40h-30z`} fill="none" stroke={MEDIO} strokeWidth="3" strokeDasharray="6 6" />
    })}
    <path d="M250 108h280v10H250zM250 194h280v10H250z" fill={AZ} />
  </>
)

const Celular = () => (
  <>
    <Figura x={92} y={240} color={MEDIO} e={1.3} />
    <path d="M140 44h96a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12h-72l-18 16v-16a12 12 0 0 1-12-12V56a12 12 0 0 1 6-12z" fill="#fff" />
    <circle cx="168" cy="72" r="6" fill={AZ} /><circle cx="191" cy="72" r="6" fill={AZ} /><circle cx="214" cy="72" r="6" fill={AZ} />
    <rect x="300" y="16" width="170" height="260" rx="26" fill={AZ} /><path d="M312 40h146v210H312z" fill="#fff" />
    <path d={Array.from({ length: 10 }, (_, i) => `M312 ${60 + i * 19}h146`).join('') + Array.from({ length: 6 }, (_, i) => `M${333 + i * 21} 40v210`).join('')} stroke={CLARO} strokeWidth="2.500" />
    <path d="M375 117h21v19h-21z" fill={AM} />
    <g className={s.pulgar}><path d="M392 260V168a27 27 0 0 1 54 0v92z" fill={LUZ} stroke={AZ} strokeWidth="4" /><path d="M404 166a15 15 0 0 1 30 0v10h-30z" fill="#fff" /></g>
  </>
)

const Privado = () => (
  <>
    <path d="M60 36h440v204H60z" fill="#fff" /><path d="M60 36h440v44H60z" fill={AZ} />
    {['Cliente', 'Pedido', 'Sueldos', 'Deudas'].map((t, i) => <text key={t} x={115 + i * 110} y="66" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">{t}</text>)}
    <path d="M86 112h58M86 150h70M86 188h50M196 112h64M196 150h44M196 188h60M306 112h56M306 150h62M306 188h48M416 112h60M416 150h48M416 188h58" stroke={CLARO} strokeWidth="13" strokeLinecap="round" />
    <path d="M170 80v160M280 80v160M390 80v160" stroke={CLARO} strokeWidth="3" />
    <g className={s.tapa}>
      <path d="M280 80h220v160H280z" fill={MEDIO} />
      <path d="M368 152v-16a22 22 0 0 1 44 0v16" fill="none" stroke={AZ} strokeWidth="9" /><rect x="352" y="148" width="76" height="58" rx="9" fill={AM} />
      <path d="M390 168v18" stroke={AZ} strokeWidth="8" strokeLinecap="round" />
    </g>
  </>
)

const ESCENAS: Record<Exclude<DibujoDeArticulo, 'cuenta'>, React.ComponentType> = {
  versiones: Versiones, copias: Copias, 'una-persona': UnaPersona, conteo: Conteo, celular: Celular, privado: Privado,
}

/** Va dentro de un párrafo de Markdown, así que solo usa elementos en línea. */
export default function DibujoDeArticulo({ nombre, alt }: { nombre: string; alt: string }) {
  if (nombre === 'cuenta') return <Cuenta />
  const Escena = ESCENAS[nombre as keyof typeof ESCENAS]
  if (!Escena) return null
  return <AlVer className={s.panel}><svg viewBox="0 0 560 240" role="img" aria-label={alt}><Escena /></svg></AlVer>
}

/** La portada del artículo: las columnas que sirven pasan de la hoja a la app. */
function PortadaExcel() {
  return (
    <span className={`${s.panel} ${s.portada}`}>
      <svg viewBox="0 0 640 300" aria-hidden="true">
        <g transform="rotate(-3 190 170)">
          <path d="M44 46h310v270H44z" fill="#fff" /><path d="M44 46h310v36H44z" fill={AZ} />
          <text x="60" y="71" fontSize="20" fontWeight="700" fill="#fff">ventas_FINAL_v3</text>
          <path d="M44 122h310M44 162h310M44 202h310M44 242h310M44 282h310M106 82v234M168 82v234M230 82v234M292 82v234" stroke={CLARO} strokeWidth="3" />
          <path d="M116 96h40M54 136h38M240 136h36M178 176h42M302 216h36M54 216h30M116 256h44M240 256h30" stroke={CLARO} strokeWidth="11" strokeLinecap="round" />
        </g>
        <rect x="420" y="26" width="166" height="310" rx="28" fill={AZ} /><rect x="431" y="37" width="144" height="288" rx="18" fill="#fff" />
        <path d="M431 55a18 18 0 0 1 18-18h108a18 18 0 0 1 18 18v45H431z" fill={AM} />
        <text x="446" y="84" fontSize="23" fontWeight="850" fill={AZ}>Mis ventas</text>
        {[MEDIO, AZ, MEDIO, AZ].map((c, i) => (
          <g key={i} className={s.vuela} style={{ ...demora(0.5 + i * 0.28), '--x': `${-330 + (i % 3) * 62}px`, '--y': `${(i % 2) * 34 - 6}px` } as React.CSSProperties}>
            <rect x="445" y={114 + i * 46} width="116" height="35" rx="8" fill={c} />
            <path d={`M458 ${131.5 + i * 46}h${[52, 40, 60, 46][i]}M540 ${131.5 + i * 46}h8`} stroke="#fff" strokeWidth="8" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    </span>
  )
}

const PORTADAS: Record<string, React.ComponentType> = { 'cuando-pasar-de-excel-a-una-app': PortadaExcel }

/** Los artículos de la base traen su propia imagen; los del código, un dibujo. */
export function Portada({ slug }: { slug: string }) {
  const Dibujo = PORTADAS[slug]
  return Dibujo ? <Dibujo /> : null
}
