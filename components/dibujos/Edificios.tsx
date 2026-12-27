import { PLATOS, cuenta } from '@/lib/carta'
import { pesos } from '@/lib/cotizador'
import Rocas from '@/components/inicio/Rocas'
import s from './dibujos.module.css'

/**
 * Los locales de una misma cuadra. Todos miden 320 × 300 y se paran sobre el borde de abajo,
 * para usarlos grandes en su página, pequeños en los enlaces y juntos en la de Facatativá.
 */
const AZ = '#001d4a', AM = '#ffb71b', MEDIO = '#5a93b7', CLARO = '#b0d4e7', LUZ = '#ffe5ab'

type Props = { vivo?: boolean }

const demora = (d: number) => ({ '--d': `${d}s` }) as React.CSSProperties

function Persona({ x, color = AZ, alto = 1, d, celular }: { x: number; color?: string; alto?: number; d?: number; celular?: boolean }) {
  return (
    <g transform={`translate(${x} 300) scale(${alto})`}>
      <g className={d === undefined ? undefined : s.llega} style={d === undefined ? undefined : demora(d)}>
        <path d="M-13 0V-36a13 13 0 0 1 26 0V0z" fill={color} />
        <circle cy="-62" r="10.5" fill={color} />
        {celular && <rect x="9" y="-42" width="9" height="15" rx="2" fill={AM} />}
      </g>
    </g>
  )
}

function Aviso({ x, y, ancho, texto, sub, d }: { x: number; y: number; ancho: number; texto: string; sub?: string; d: number }) {
  const alto = sub ? 44 : 28
  return (
    <g className={s.salta} style={demora(d)}>
      <path d={`M${x + 22} ${y + alto - 1}l4 11 12-11z`} fill={AM} />
      <rect x={x} y={y} width={ancho} height={alto} rx="9" fill={AM} />
      <text x={x + 11} y={y + 18} fontSize="12.5" fontWeight="650" fill={AZ}>{texto}</text>
      {sub && <text x={x + 11} y={y + 36} fontSize="17" fontWeight="850" fill={AZ}>{sub}</text>}
    </g>
  )
}

const Letrero = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff" letterSpacing="-.2">{children}</text>
)

/** Toldo de rayas con el borde ondulado. */
function Toldo({ x, y, n, paso = 24 }: { x: number; y: number; n: number; paso?: number }) {
  return Array.from({ length: n }, (_, i) => (
    <path key={i} d={`M${x + i * paso} ${y}h${paso}v24a${paso / 2} 10 0 0 1-${paso} 0z`} fill={i % 2 ? '#fff' : MEDIO} stroke={MEDIO} strokeWidth="1.5" />
  ))
}

export function Restaurante({ vivo }: Props) {
  return (
    <>
      <path d="M210 74V42h26v32" fill={MEDIO} />
      <path d="M36 74h248v226H36z" fill="#fff" />
      <path d="M28 66h264v14H28z" fill={AZ} />
      <path d="M36 80h248v36H36z" fill={AZ} />
      <Letrero x={160} y={104}>Restaurante</Letrero>
      <path d="M54 146h128v92H54z" fill={LUZ} />
      <path d="M94 140v26M142 140v26" stroke={AZ} strokeWidth="2.5" />
      <path d="M82 178a12 12 0 0 1 24 0zM130 178a12 12 0 0 1 24 0z" fill={AZ} />
      <g fill={MEDIO}><circle cx="84" cy="200" r="8" /><path d="M72 238v-14a12 12 0 0 1 24 0v14zM138 238v-14a12 12 0 0 1 24 0v14z" /><circle cx="150" cy="200" r="8" /></g>
      <path d="M100 222h34v4h-15v12h-4v-12h-15z" fill={AZ} />
      <path d="M54 146h128v92H54z" fill="none" stroke={AZ} strokeWidth="5" />
      <path d="M206 158h54v142h-54z" fill={AZ} />
      <path d="M214 168h38v62h-38z" fill={LUZ} />
      <circle cx="250" cy="246" r="3.5" fill={AM} />
      <Toldo x={40} y={116} n={10} />
      {/* la mesa de afuera, con su código */}
      <path d="M54 254h76v7H96v39h-8v-39H54z" fill={AZ} />
      <path d="M82 230h22v24H82z" fill="#fff" stroke={AZ} strokeWidth="2.5" />
      <path d="M86 234h6v6h-6zM94 234h6v6h-6zM86 242h6v6h-6zM96 244h4v4h-4z" fill={AZ} />
      <Persona x={34} alto={0.98} color={AZ} celular={vivo} />
      {vivo && (
        <>
          <Persona x={166} color={MEDIO} d={0.5} />
          <Aviso x={14} y={166} ancho={122} texto="La mesa 4 pagó" sub={pesos(cuenta(PLATOS))} d={1.5} />
        </>
      )}
    </>
  )
}

export function Academia({ vivo }: Props) {
  const alumnos = [[60, AZ, 0.82], [112, MEDIO, 0.7], [164, AZ, 0.76]] as const
  return (
    <>
      <path d="M26 142C70 62 250 62 294 142z" fill={AZ} />
      <path d="M36 140h248v160H36z" fill="#fff" />
      <path d="M36 140h248v30H36z" fill={MEDIO} />
      <text x="160" y="128" textAnchor="middle" fontSize="21" fontWeight="800" fill="#fff">Academia</text>
      <path d="M160 40v46" stroke={AZ} strokeWidth="4" />
      <path d="M162 40h40l-9 11 9 11h-40z" fill={AM} />
      <path d="M52 186h36v30H52zM98 186h36v30H98zM144 186h36v30h-36z" fill={CLARO} />
      <path d="M204 186h62v114h-62z" fill={AZ} />
      <path d="M212 194h21v106h-21zM237 194h21v106h-21z" fill={CLARO} />
      {alumnos.map(([x, color, alto], i) => (
        <g key={x}>
          <Persona x={x} color={color} alto={alto} d={vivo ? i * 0.18 : undefined} />
          {vivo && (
            <g className={s.salta} style={demora(1 + i * 0.35)}>
              <circle cx={x} cy="222" r="12" fill={AM} />
              <path d={`M${x - 5} 222l4 4 7-8`} fill="none" stroke={AZ} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>
      ))}
      <g className={vivo ? s.rueda : undefined}>
        <circle cx="194" cy="289" r="11" fill="#fff" stroke={AZ} strokeWidth="3" />
        <path d="M194 283l5.500 4-2 6.500h-7l-2-6.500z" fill={AZ} />
      </g>
      {vivo && <Aviso x={170} y={150} ancho={124} texto="Al día este mes" sub="3 de 3" d={2.2} />}
    </>
  )
}

export function Tienda({ vivo }: Props) {
  const productos = [0, 1, 2].flatMap(f => [0, 1, 2, 3].map(c => ({ x: 62 + c * 31, y: 150 + f * 36, i: f * 4 + c })))
  const colores = [MEDIO, AZ, '#fff', AZ, CLARO, MEDIO, AZ, '#fff']
  return (
    <>
      <path d="M36 62h248v238H36z" fill={MEDIO} />
      <path d="M28 54h264v14H28z" fill={AZ} />
      <Letrero x={160} y={96}>Tienda</Letrero>
      <path d="M52 134h140v124H52z" fill={LUZ} />
      {productos.map(({ x, y, i }) =>
        vivo && i === 6 ? (
          <rect key={i} x={x} y={y} width="24" height="24" rx="3" fill={AM} className={s.vendido} />
        ) : (
          <rect key={i} x={x} y={i % 3 ? y : y + 6} width="24" height={i % 3 ? 24 : 18} rx="3" fill={colores[i % colores.length]} />
        ),
      )}
      <path d="M52 174h140v5H52zM52 210h140v5H52zM52 246h140v12H52z" fill={AZ} />
      <path d="M52 134h140v124H52z" fill="none" stroke={AZ} strokeWidth="5" />
      <path d="M212 146h52v154h-52z" fill={AZ} />
      <path d="M220 156h36v66h-36z" fill={LUZ} />
      <Toldo x={40} y={108} n={10} />
      <path d="M58 300v-26h40v26z" fill="#fff" stroke={AZ} strokeWidth="3" />
      <path d="M74 274h8v10h-8z" fill={AM} />
      {vivo ? (
        <>
          <g className={s.sale}>
            <Persona x={238} />
            <rect x="250" y="252" width="22" height="20" rx="3" fill={AM} />
          </g>
          <Aviso x={108} y={116} ancho={118} texto="Camisetas" sub="Quedan 11" d={1.7} />
        </>
      ) : (
        <Persona x={286} />
      )}
    </>
  )
}

export function Consultorio({ vivo }: Props) {
  return (
    <>
      <path d="M52 46h216v254H52z" fill="#fff" />
      <path d="M44 38h232v14H44z" fill={AZ} />
      <path d="M52 146h216v32H52z" fill={AZ} />
      <Letrero x={160} y={168}>Consultorio</Letrero>
      <path d="M72 72h44v52H72zM204 72h44v52h-44z" fill={CLARO} />
      <path d="M94 72v52M226 72v52" stroke="#fff" strokeWidth="4" />
      <circle cx="160" cy="98" r="30" fill={AZ} />
      <circle cx="160" cy="98" r="24" fill="#fff" />
      <path d="M160 98v-17" stroke={AZ} strokeWidth="4" strokeLinecap="round" className={vivo ? s.minutero : undefined} />
      <path d="M160 98h12" stroke={AM} strokeWidth="5" strokeLinecap="round" />
      <path d="M206 196h44v104h-44z" fill={MEDIO} />
      <path d="M213 204h30v44h-30z" fill={CLARO} />
      <path d="M72 200h108v48H72z" fill={CLARO} />
      <path d="M126 200v48" stroke="#fff" strokeWidth="4" />
      <path d="M66 274h92v7h-8v19h-7v-19H81v19h-7v-19h-8z" fill={AZ} />
      <path d="M276 300v-18h26v18z" fill={AZ} />
      <path d="M289 284c-20-8-18-28-14-36 10 6 14 16 14 26 0-12 6-24 14-28 4 14-2 32-14 38z" fill={MEDIO} />
      <g transform="translate(0 -20)"><Persona x={92} alto={0.86} /></g>
      {vivo && (
        <>
          <Persona x={186} color={AZ} d={0.4} celular />
          <Aviso x={120} y={186} ancho={128} texto="Ana, a las 3:00" sub="Confirmada" d={1.7} />
        </>
      )}
    </>
  )
}

/** Una torre a medio armar: cada piso es una pieza de la app. */
export function EnObra() {
  return (
    <>
      {([['#fff', AZ], [MEDIO, '#fff'], [AZ, AM], ['#fff', AZ]] as const).map(([muro, ventana], i) => (
        <g key={i} transform={`translate(0 ${246 - i * 54})`}>
          <path d="M66 0h140v54H66z" fill={muro} />
          <path d="M82 16h24v22H82zM124 16h24v22h-24zM166 16h24v22h-24z" fill={ventana} />
        </g>
      ))}
      <path d="M58 78h156v9H58z" fill={AZ} />
      <path d="M252 300V26M100 34h176M252 26l-50 8M252 26l24 8M138 34v18" stroke={AZ} strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M112 52h52v22h-52z" fill={AM} />
    </>
  )
}

/** La hoja de cálculo que se vuelve app. */
export function DeHojaAApp() {
  return (
    <>
      <path d="M34 84h180v216H34z" fill="#fff" />
      <path d="M34 84h180v28H34z" fill={MEDIO} />
      <path d="M34 148h180M34 184h180M34 220h180M34 256h180M79 84v216M124 84v216M169 84v216" stroke={CLARO} strokeWidth="4" />
      <path d="M85 154h33v24H85zM130 226h33v24h-33z" fill={LUZ} />
      <rect x="186" y="118" width="106" height="182" rx="18" fill={AZ} />
      <rect x="194" y="126" width="90" height="166" rx="11" fill="#fff" />
      <path d="M194 137a11 11 0 0 1 11-11h68a11 11 0 0 1 11 11v30h-90z" fill={AM} />
      <path d="M206 184h66M206 208h66M206 232h40" stroke={CLARO} strokeWidth="10" strokeLinecap="round" />
      <rect x="206" y="254" width="66" height="24" rx="7" fill={AZ} />
    </>
  )
}

function Lote({ x, ancho, children }: { x: number; ancho: number; children: React.ReactNode }) {
  const alto = (ancho * 300) / 320
  return <svg x={x} y={905 - alto} width={ancho} height={alto} viewBox="0 0 320 300" overflow="visible">{children}</svg>
}

/** La cuadra completa frente a las Piedras del Tunjo. */
function Pueblo() {
  return (
    <svg viewBox="372 400 860 505" className={s.pueblo} aria-hidden="true" style={{ '--c3': CLARO, '--c4': MEDIO } as React.CSSProperties}>
      <circle cx="1080" cy="500" r="58" fill={AM} className={s.sol} />
      <Rocas />
      <Lote x={384} ancho={206}><Tienda /></Lote>
      <Lote x={592} ancho={206}><Restaurante /></Lote>
      <Lote x={804} ancho={212}><Academia /></Lote>
      <Lote x={1012} ancho={206}><Consultorio /></Lote>
    </svg>
  )
}

export const LOCALES: Record<string, React.ComponentType<Props>> = {
  'apps-para-restaurantes': Restaurante,
  'apps-para-academias': Academia,
  'apps-para-tiendas': Tienda,
  'apps-para-consultorios': Consultorio,
  'cuanto-cuesta-una-app': EnObra,
}

/** Las piedras solas, para el enlace pequeño a Facatativá. */
const Piedras = () => <svg viewBox="560 405 580 500" x="0" y="24" width="320" height="276" style={{ '--c3': MEDIO, '--c4': AZ } as React.CSSProperties}><Rocas /></svg>

export function Miniatura({ slug }: { slug: string }) {
  const Local = LOCALES[slug] ?? (slug === 'desarrollo-de-software-facatativa' ? Piedras : DeHojaAApp)
  return <svg viewBox="0 0 320 300" aria-hidden="true"><Local /></svg>
}

export function Escena({ slug }: { slug: string }) {
  if (slug === 'desarrollo-de-software-facatativa') return <Pueblo />
  const Local = LOCALES[slug]
  return <svg viewBox="0 24 320 276" className={s.local} aria-hidden="true"><Local vivo /></svg>
}
