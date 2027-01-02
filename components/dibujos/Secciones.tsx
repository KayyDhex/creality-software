import Image from 'next/image'
import { MENSUALIDAD, pesos } from '@/lib/cotizador'
import type { Dibujo } from '@/lib/paginas'
import dreamSports from '@/public/projects/dreamsports/Mockup_02.png'
import AlVer from './AlVer'
import { Miniatura } from './Edificios'
import s from './dibujos.module.css'

const AZ = '#001d4a', AM = '#ffb71b', MEDIO = '#5a93b7', CI = '#dceefa'
/** La forma rara de tu negocio: la misma ficha en los dos lados. */
const FICHA = 'M0 0H112V34H84V84H34V58H0z'

function Encaje() {
  return (
    <AlVer className={s.panel}>
      <svg viewBox="0 0 560 320" aria-hidden="true">
        <path d="M30 150h226v170H30z" fill={MEDIO} />
        <circle cx="143" cy="196" r="34" fill={CI} />
        <path d="M109 148h68v48h-68z" fill={CI} />
        <text x="143" y="292" textAnchor="middle" fontSize="25" fontWeight="750" fill={AZ}>Ya hecho</text>
        <g className={s.noCabe}><path d={FICHA} fill={AM} transform="translate(92 74) rotate(-9 56 42)" /></g>
        <path d="M304 150h226v170H304z" fill={AZ} />
        <path d={FICHA} fill={CI} transform="translate(361 149.500)" />
        <text x="417" y="292" textAnchor="middle" fontSize="25" fontWeight="750" fill="#fff">A la medida</text>
        <g className={s.cabe}><path d={FICHA} fill={AM} transform="translate(361 149.500)" /></g>
      </svg>
    </AlVer>
  )
}

function Crecer() {
  return (
    <AlVer className={s.panel}>
      <svg viewBox="0 0 560 320" aria-hidden="true">
        {[0, 1, 2].map(i => {
          const x = 36 + i * 172
          return (
            <g key={i}>
              {Array.from({ length: i + 1 }, (_, p) => (
                <g key={p} className={p ? s.crece : undefined} style={{ '--d': `${i * 0.45 + p * 0.2}s` } as React.CSSProperties}>
                  <path d={`M${x} ${256 - p * 62}h144v64H${x}z`} fill={['#fff', MEDIO, AZ][p]} />
                  {p ? <path d={`M${x + 18} ${274 - p * 62}h26v26h-26zM${x + 59} ${274 - p * 62}h26v26h-26zM${x + 100} ${274 - p * 62}h26v26h-26z`} fill={p === 1 ? '#fff' : AM} />
                    : <path d={`M${x + 54} 274h36v46h-36z`} fill={AM} />}
                </g>
              ))}
              <path className={s.crece} style={{ '--d': `${i * 0.45}s` } as React.CSSProperties} d={`M${x - 7} ${246 - i * 62}h158v12H${x - 7}z`} fill={AZ} />
            </g>
          )
        })}
        <path d="M44 84h238M264 68l20 16-20 16" transform="translate(0 -38)" stroke={AZ} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </AlVer>
  )
}

function Mensualidad() {
  return (
    <div className={s.mensualidad}>
      <div>
        <h3><b>{pesos(MENSUALIDAD)}</b> al mes cubre</h3>
        <ul>{['El servidor', 'Las copias de seguridad', 'Los arreglos'].map(x => <li key={x}>{x}</li>)}</ul>
      </div>
      <div>
        <h3>No cubre</h3>
        <ul>{['Funciones nuevas', 'La comisión que cobra la pasarela por cada pago', 'La factura electrónica'].map(x => <li key={x}>{x}</li>)}</ul>
      </div>
    </div>
  )
}

export function DibujoDeSeccion({ nombre }: { nombre: Dibujo }) {
  if (nombre === 'encaje') return <Encaje />
  if (nombre === 'crecer') return <Crecer />
  if (nombre === 'mensualidad') return <Mensualidad />
  if (nombre === 'dream-sports') return <div className={s.foto}><Image src={dreamSports} alt="Plataforma de Dream Sports" sizes="(max-width: 820px) 92vw, 560px" /></div>
  return null
}

/** Un local sobre su acera, encima de cada punto. */
export const Local = ({ slug }: { slug: string }) => <span className={s.acera}><Miniatura slug={slug} /></span>
