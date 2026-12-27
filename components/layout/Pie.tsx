import Rocas from '@/components/inicio/Rocas'
import { PAISAJE, coloresDelCielo } from '@/components/inicio/cielo'
import { MENSAJE_GENERAL, WHATSAPP_VISIBLE, enlaceWhatsApp } from '@/lib/cotizador'
import s from './Pie.module.css'

const NOCHE = Object.fromEntries(coloresDelCielo(1).map((color, i) => [`--c${i}`, color])) as React.CSSProperties

const REDES = [
  {
    nombre: 'WhatsApp',
    detalle: WHATSAPP_VISIBLE,
    href: enlaceWhatsApp(MENSAJE_GENERAL),
    icono: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.500-6.100c-.25-.13-1.460-.72-1.690-.8-.22-.08-.39-.13-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.700 6.700 0 0 1-3.350-2.930c-.25-.43.25-.4.72-1.340.08-.16.04-.3-.02-.43-.06-.12-.55-1.330-.76-1.820-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.300c-.22.25-.85.830-.85 2.030s.87 2.360 1 2.520c.12.16 1.720 2.620 4.160 3.680 1.550.67 2.150.72 2.920.61.47-.07 1.460-.6 1.660-1.170.21-.58.21-1.070.15-1.180-.06-.1-.22-.16-.47-.28z',
  },
  {
    nombre: 'Instagram',
    detalle: '@creality.sof',
    href: 'https://www.instagram.com/creality.sof/',
    icono: 'M7.500 2h9A5.500 5.500 0 0 1 22 7.500v9a5.500 5.500 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.300-3.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z',
  },
  {
    nombre: 'LinkedIn',
    detalle: 'CReality Software',
    href: 'https://www.linkedin.com/company/creality-software/',
    icono: 'M3 9h4v12H3zM5 3a2.200 2.200 0 1 1 0 4.400A2.200 2.200 0 0 1 5 3zM9.500 9h3.800v1.700c.6-1.100 1.900-2 3.800-2 3.900 0 4.900 2.400 4.900 5.700V21h-4v-5.900c0-1.500 0-3.200-2-3.200s-2.400 1.500-2.400 3.100V21h-4z',
  },
]

/** La historia termina aquí: la misma ciudad, ya de noche y con las ventanas prendidas. */
export default function Pie() {
  return (
    <footer className={s.pie} style={NOCHE} data-fondo="oscuro">
      <svg className={s.ciudad} viewBox="0 370 1440 530" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g transform="translate(0 90)"><Rocas /></g>
        <path d={PAISAJE.lejos} fill="var(--c3)" />
        <path d={PAISAJE.cerca} fill="var(--c4)" />
        <path d={PAISAJE.ventanas} fill="#ffb71b" />
      </svg>
      <div className={s.contenido}>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- un SVG no gana nada con next/image */}
          <img src="/logos/Logo blanco.svg" alt="CReality Software" width={203} height={64} />
          <p>Software a la medida, hecho en Facatativá para negocios de toda Colombia.</p>
        </div>
        <ul>
          {REDES.map(r => (
            <li key={r.nombre}>
              <a href={r.href} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={r.icono} fillRule="evenodd" /></svg>
                <span>{r.nombre}<small>{r.detalle}</small></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
