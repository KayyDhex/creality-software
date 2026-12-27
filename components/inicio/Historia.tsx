'use client'
import { useEffect, useRef, useState } from 'react'
import { PLATOS, cuenta, masVendidos, minutosDelReloj, momento, ventas } from '@/lib/carta'
import { pesos } from '@/lib/cotizador'
import Rocas from './Rocas'
import { ATARDECER, PAISAJE, coloresDelCielo, limitar, mezclar, mezclarColor } from './cielo'
import s from './inicio.module.css'

const CUENTA = pesos(cuenta(PLATOS))
const RANKING = masVendidos(PLATOS)

/** `queda` es la posición final de las tres columnas que sirven; las demás se caen. */
const COLUMNAS: { celdas: string[]; queda?: number }[] = [
  { celdas: ['plato', ...PLATOS.map(p => p.nombre)], queda: 0 },
  { celdas: ['obs', '', 'ojo', '', ''] },
  { celdas: ['precio', ...PLATOS.map(p => pesos(p.precio))], queda: 1 },
  { celdas: ['foto 2', '', '', '', ''] },
  { celdas: ['ref', 'x', '', 'x', ''] },
  { celdas: ['tipo', ...PLATOS.map(p => p.tipo)], queda: 2 },
  { celdas: ['fax', '', '', '', ''] },
  { celdas: ['nota2', 'ver', '', '', '??'] },
  { celdas: ['color', '', '', '', ''] },
]
const VACIAS = Array.from({ length: 8 }, () => '')
const ANCHO = 68
const ANCHO_FINAL = 92.7

const CAPITULOS = [
  {
    titulo: 'Tu app empieza esta misma tarde',
    texto: 'Hacemos software pequeño para negocios que ya no caben en un Excel. Solo la app, o con un agente que te ayuda a llevar el negocio. Baja y mira.',
  },
  {
    titulo: 'Leemos tu carta y quitamos lo que sobra',
    texto: 'De nueve columnas quedan tres. Las otras seis nadie las llenaba.',
  },
  {
    titulo: 'Tu carta ya está en la mesa',
    texto: 'El comensal escanea el código y la abre en su celular, sin descargar nada.',
  },
  {
    titulo: 'Pide sin esperar a nadie',
    texto: 'Escoge, la cuenta se suma sola y el pedido llega a la cocina.',
  },
  {
    titulo: 'Se va el sol y la mesa 4 ya pagó',
    texto: 'Paga desde su silla y a ti te llega el aviso. Pruebas esta primera versión y nos dices qué cambiar.',
  },
  {
    titulo: 'Cierras y le preguntas a tu negocio cómo le fue',
    texto: 'Si quieres, a tu app le sumamos un agente: le escribes por chat y te responde con cuentas, reportes o un Excel. Nosotros lo instalamos y lo manejamos.',
  },
]
const ULTIMO = CAPITULOS.length - 1
/** Capítulo en que la mesa paga; el siguiente ya es el cierre del día. */
const PAGO = ULTIMO - 1
const COLORES = coloresDelCielo(0)

function moverColumnas(columnas: HTMLElement, avance: number) {
  let caidas = 0
  COLUMNAS.forEach(({ queda }, j) => {
    const el = columnas.children[j] as HTMLElement
    if (queda !== undefined) {
      const v = limitar((avance - 0.55) / 0.4)
      const suave = v * v * (3 - 2 * v)
      el.style.transform = `translateX(${mezclar(j * ANCHO, queda * ANCHO_FINAL, suave)}px)`
      el.style.width = `${mezclar(ANCHO, ANCHO_FINAL, suave)}px`
    } else {
      const v = limitar(avance * 1.9 - caidas++ * 0.13)
      el.style.transform = `translate(${j * ANCHO - v * 20}px,${v * v * 560}px) rotate(${v * (j % 2 ? 14 : -11)}deg)`
    }
  })
}

export default function Historia() {
  const seccion = useRef<HTMLElement>(null)
  const escena = useRef<HTMLDivElement>(null)
  const sol = useRef<SVGCircleElement>(null)
  const estrellas = useRef<SVGPathElement>(null)
  const ventanas = useRef<SVGPathElement>(null)
  const hora = useRef<HTMLSpanElement>(null)
  const columnas = useRef<HTMLDivElement>(null)
  const [capitulo, setCapitulo] = useState(0)

  useEffect(() => {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)')
    let actual: number | null = null
    let cuadro = 0

    const pintar = (avance: number) => {
      const i = Math.min(ULTIMO, Math.floor(avance * CAPITULOS.length + 1e-6))
      const { tarde, noche } = quieto.matches
        ? { tarde: Math.min(1, i / PAGO), noche: i === ULTIMO ? 1 : 0 }
        : momento(avance, CAPITULOS.length)
      const p = tarde
      const estilo = escena.current!.style
      coloresDelCielo(p).forEach((color, c) => estilo.setProperty(`--c${c}`, color))
      seccion.current!.style.backgroundColor = estilo.getPropertyValue('--c0')
      const oscuro = p > ATARDECER
      estilo.setProperty('--txt', oscuro ? '#fff' : '#001d4a')
      sol.current!.setAttribute('cy', String(mezclar(170, 730, Math.pow(p / 0.86, 1.5))))
      sol.current!.setAttribute('fill', mezclarColor('#fff4d0', '#ffb71b', limitar((p - 0.3) / 0.35)))
      estrellas.current!.style.opacity = String(limitar((p - 0.8) / 0.2))
      ventanas.current!.style.opacity = String(limitar((p - 0.62) / 0.22))
      const minutos = minutosDelReloj(tarde, noche)
      hora.current!.textContent = `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, '0')}`
      moverColumnas(columnas.current!, quieto.matches ? 1 : limitar((p - 0.24) / 0.13))
      setCapitulo(i)

      const fondo = oscuro ? 'oscuro' : 'claro'
      if (seccion.current!.dataset.fondo !== fondo) {
        seccion.current!.dataset.fondo = fondo
        dispatchEvent(new Event('cambio-de-fondo'))
      }
    }

    /* El avance persigue al scroll con un poco de inercia y se detiene al alcanzarlo. */
    const avanzar = () => {
      cuadro = 0
      const r = seccion.current!.getBoundingClientRect()
      const meta = limitar(-r.top / (r.height - innerHeight))
      if (actual === null || quieto.matches || Math.abs(meta - actual) < 0.0004) actual = meta
      else actual = mezclar(actual, meta, 0.14)
      pintar(actual)
      if (actual !== meta) pedir()
      else dispatchEvent(new Event('cambio-de-fondo'))
    }
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(avanzar)
    }

    pedir()
    addEventListener('scroll', pedir, { passive: true })
    addEventListener('resize', pedir)
    quieto.addEventListener('change', pedir)
    return () => {
      cancelAnimationFrame(cuadro)
      removeEventListener('scroll', pedir)
      removeEventListener('resize', pedir)
      quieto.removeEventListener('change', pedir)
    }
  }, [])

  const pidiendo = capitulo >= 3
  const pagada = capitulo >= PAGO

  return (
    <section ref={seccion} className={s.hist} data-fondo="claro" data-fija="">
      <div
        ref={escena}
        className={s.esc}
        style={{ '--txt': '#001d4a', ...Object.fromEntries(COLORES.map((c, i) => [`--c${i}`, c])) } as React.CSSProperties}
      >
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path ref={estrellas} d={PAISAJE.estrellas} fill="#fff" style={{ opacity: 0 }} />
          <circle ref={sol} r="62" cx="950" cy="170" fill="#fff4d0" />
          <path
            fill="var(--c2)"
            d="M0 640C120 560 190 590 280 520C350 468 400 500 470 440C520 398 560 420 600 452C690 520 760 470 850 500C960 536 1010 430 1110 452C1230 480 1300 560 1440 530V900H0Z"
          />
          <Rocas />
          <path d={PAISAJE.lejos} fill="var(--c3)" />
          <path d={PAISAJE.cerca} fill="var(--c4)" />
          <path ref={ventanas} d={PAISAJE.ventanas} fill="#ffb71b" style={{ opacity: 0 }} />
        </svg>

        <div className={s.rej}>
          <div>
            <div className={s.reloj} aria-hidden="true">
              <span ref={hora}>2:00</span>
              <small>p. m.</small>
            </div>
            <div className={s.caps}>
              {CAPITULOS.map((c, i) => {
                const Titulo = i ? 'h2' : 'h1'
                return (
                  <div key={c.titulo} className={i === capitulo ? s.on : undefined}>
                    <Titulo>{c.titulo}</Titulo>
                    <p>{c.texto}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className={`${s.tel} ${s.t1} ${s[`s${capitulo}`]}`} aria-hidden="true">
            <div className={s.pan}>
              <div className={`${s.lin} ${s.chat}`}>
                <b>CReality</b>
                <div className={s.glo}>Hola, tengo un restaurante y los viernes no damos abasto para cobrar</div>
                <div className={s.glo}>
                  <div className={s.xl}>
                    <svg viewBox="0 0 24 24">
                      <path d="M3 4h18v16H3zM3 10h18M3 15h18M10 4v16" />
                    </svg>
                    carta_FINAL_v3.xlsx
                  </div>
                </div>
                <div className={`${s.glo} ${s.el}`}>Lo tenemos. A las 6 te mandamos algo para probar.</div>
              </div>

              <div className={`${s.lin} ${s.calc}`}>
                <b>carta_FINAL_v3.xlsx</b>
                <div ref={columnas} className={s.cols}>
                  {COLUMNAS.map(({ celdas, queda }, j) => (
                    <div
                      key={celdas[0]}
                      className={s.co}
                      style={{ transform: `translateX(${j * ANCHO}px)`, zIndex: queda === undefined ? 2 : undefined }}
                    >
                      {[...celdas, ...VACIAS].map((celda, i) => (
                        <i key={i}>{celda}</i>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${s.lin} ${s.app}`}>
                <div className={s.top}>
                  <b>{pidiendo ? 'Cuenta de la mesa 4' : 'Mesa 4'}</b>
                  <strong>{pagada ? 'Pagada' : pidiendo ? CUENTA : 'La carta'}</strong>
                </div>
                {PLATOS.map(p => (
                  <div key={p.nombre} className={s.fila}>
                    <span>
                      {p.nombre}
                      <small>{pesos(p.precio)}</small>
                    </span>
                    {p.pedido && <em>Pedido</em>}
                  </div>
                ))}
                <div className={s.pagar}>{pagada ? 'Pago recibido' : `Pagar ${CUENTA}`}</div>
              </div>

              <div className={`${s.lin} ${s.chat} ${s.agente}`}>
                <b>
                  Tu negocio<small>Agente</small>
                </b>
                <div className={s.glo}>¿Cómo nos fue hoy?</div>
                <div className={`${s.glo} ${s.el}`}>
                  Vendiste <strong>{pesos(ventas(PLATOS))}</strong>
                  <div className={s.barras}>
                    {RANKING.map(p => (
                      <div key={p.nombre}>
                        <span>{p.nombre}</span>
                        <i style={{ width: `${(p.vendidos / RANKING[0].vendidos) * 100}%` }} />
                        <span>{p.vendidos}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={s.glo}>Pásamelo en Excel</div>
                <div className={`${s.glo} ${s.el}`}>
                  <div className={s.xl}>
                    <svg viewBox="0 0 24 24">
                      <path d="M3 4h18v16H3zM3 10h18M3 15h18M10 4v16" />
                    </svg>
                    ventas_viernes.xlsx
                  </div>
                </div>
              </div>
            </div>
            <div className={s.toast}>
              <small>En tu caja</small>La mesa 4 pagó {CUENTA}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
