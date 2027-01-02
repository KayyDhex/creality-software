'use client'
import { useRef, useState } from 'react'
import {
  AGENTE, DOLORES, MENSAJE_GENERAL, NEGOCIOS, OTRO_NEGOCIO, PIEZAS, TODO_A_MANO, WHATSAPP_VISIBLE, cotizar, enlaceWhatsApp, mensaje, pesos, type Pieza,
} from '@/lib/cotizador'
import { estimar, type Perdida } from '@/lib/evaluacion'
import AppDePrueba from './AppDePrueba'
import Evaluacion from './Evaluacion'
import s from './inicio.module.css'

const ICONOS: Record<Pieza, string> = {
  ins: 'M5 6h12M5 12h12M5 18h7M21 15v8M17 19h8',
  pag: 'M3 7h24v16H3zM3 12h24M8 18h5',
  cit: 'M4 6h22v20H4zM4 12h22M10 3v5M20 3v5',
  ped: 'M4 9l11-6 11 6v12l-11 6-11-6zM4 9l11 6 11-6M15 15v12',
  inv: 'M4 4h9v9H4zM17 4h9v9h-9zM4 17h9v9H4zM17 17h9v9h-9z',
  rec: 'M15 4a8 8 0 0 0-8 8v6l-3 4h22l-3-4v-6a8 8 0 0 0-8-8zM12 26h6',
}

function nota(piezas: Pieza[], conAgente: boolean): string {
  if (!piezas.length) return 'Toca una pieza para ver cuánto cuesta.'
  if (!cotizar(piezas))
    return 'Si solo necesitas recordatorios, no nos contrates: una app de agenda ya hecha te sale mucho más barata. Nosotros los sumamos cuando ya hay algo más que resolver.'
  return [
    'El precio incluye tus datos ya cargados y una videollamada para enseñarle a tu equipo.',
    'El mes cubre servidor, copias de seguridad y arreglos.',
    piezas.includes('pag') && 'La pasarela te cobra aparte su comisión por cada pago.',
    conAgente && `El agente lo instalamos, actualizamos y manejamos nosotros. Su mes incluye esa gestión, unas ${AGENTE.preguntas} preguntas al día y hasta una hora de ajustes.`,
    'Te damos el precio cerrado antes de empezar.',
  ].filter(Boolean).join(' ')
}

/** La pieza vuela desde su botón hasta el celular. */
function volar(boton: HTMLElement, destino: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const a = boton.getBoundingClientRect()
  const b = destino.getBoundingClientRect()
  const ficha = document.createElement('div')
  ficha.className = s.fly
  ficha.textContent = boton.textContent
  Object.assign(ficha.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` })
  boton.closest(`.${s.sitio}`)!.append(ficha)
  const x = b.left + b.width / 2 - a.left - a.width / 2
  const y = b.top + b.height / 2 - a.top - a.height / 2
  ficha.animate(
    [
      { transform: 'none' },
      { transform: `translate(${x / 2}px,${y / 2 - 90}px) rotate(8deg)` },
      { transform: `translate(${x}px,${y}px) scale(.8)`, opacity: 0 },
    ],
    { duration: 460, easing: 'ease-in-out' },
  ).onfinish = () => ficha.remove()
}

export default function Armador({ children }: { children: React.ReactNode }) {
  const [negocio, setNegocio] = useState('un restaurante')
  const [propio, setPropio] = useState('')
  const [tocado, setTocado] = useState(false)
  const [dolor, setDolor] = useState('cobrar a mano')
  const [piezas, setPiezas] = useState<Pieza[]>(NEGOCIOS['un restaurante'].piezas)
  const [nueva, setNueva] = useState<Pieza | null>(null)
  const [conAgente, setConAgente] = useState(false)
  const [perdida, setPerdida] = useState<Perdida | null>(null)
  const [valor, setValor] = useState(0)
  /** Si el negocio se eligió en la evaluación, el campo de abajo no debe llevarse la pantalla. */
  const [enfocar, setEnfocar] = useState(true)
  const telefono = useRef<HTMLDivElement>(null)

  const cotizacion = cotizar(piezas, conAgente)
  const otro = negocio === OTRO_NEGOCIO
  const nombre = otro ? propio.trim() || 'un negocio' : negocio
  const estimado = estimar(perdida, valor)
  // Una idea todavía no tiene ventas que perder, aunque haya respondido antes por otro negocio.
  const alMes = negocio === 'una idea personal' ? 0 : estimado?.alMes
  // El restaurante es solo el ejemplo inicial: nadie lo envía si no lo eligió.
  const texto = tocado ? mensaje(nombre, dolor, piezas, conAgente, alMes) : MENSAJE_GENERAL

  const elegirNegocio = (valor: string, desdeArmador = true) => {
    setEnfocar(desdeArmador)
    const propias = NEGOCIOS[valor].piezas
    setTocado(true)
    setNegocio(valor)
    setPiezas(propias)
    setNueva(null)
    const pieza = DOLORES[dolor]
    if (valor === OTRO_NEGOCIO) setDolor(TODO_A_MANO)
    else if (!pieza || !propias.includes(pieza))
      setDolor(Object.keys(DOLORES).find(d => DOLORES[d] === propias[0])!)
  }
  const elegirDolor = (valor: string) => {
    const pieza = DOLORES[valor]
    setTocado(true)
    setDolor(valor)
    if (pieza && !piezas.includes(pieza)) {
      setPiezas([...piezas, pieza])
      setNueva(pieza)
    }
  }
  const elegirAgente = (valor: boolean) => {
    setTocado(true)
    setConAgente(valor)
    setNueva(null)
  }
  const alternar = (pieza: Pieza, boton: HTMLElement) => {
    setTocado(true)
    if (piezas.includes(pieza)) {
      setPiezas(piezas.filter(p => p !== pieza))
      setNueva(null)
    } else {
      volar(boton, telefono.current!)
      setPiezas([...piezas, pieza])
      setNueva(pieza)
    }
  }

  return (
    <>
      <Evaluacion
        negocio={tocado ? negocio : ''}
        piezas={piezas}
        perdida={perdida}
        valor={valor}
        estimado={estimado}
        alNegocio={n => elegirNegocio(n, false)}
        alPerdida={setPerdida}
        alValor={setValor}
      />
      <section id="arma" className={s.arma} data-fondo="oscuro" data-sin-boton="">
        <div className={s.rej}>
          <div>
            <h2 className={s.frase}>
              Ahora la tuya. Tengo{' '}
              <select aria-label="Tipo de negocio" value={negocio} onChange={e => elegirNegocio(e.target.value)}>
                {Object.keys(NEGOCIOS).map(n => <option key={n}>{n}</option>)}
              </select>{' '}
              {otro && (
                <>
                  <input
                    aria-label="Escribe tu negocio"
                    placeholder="una ferretería"
                    maxLength={40}
                    autoFocus={enfocar}
                    value={propio}
                    onChange={e => setPropio(e.target.value)}
                  />{' '}
                </>
              )}
              y quiero dejar de{' '}
              <select aria-label="Lo que quieres dejar de hacer" value={dolor} onChange={e => elegirDolor(e.target.value)}>
                {Object.keys(DOLORES).map(d => <option key={d}>{d}</option>)}
              </select>
            </h2>
            <p className={s.pista}>Toca lo subrayado para cambiarlo. Si tu negocio no está, elige «otro negocio» y escríbelo.</p>

            <div className={s.pzs} role="group" aria-label="Piezas de tu app">
              {(Object.keys(PIEZAS) as Pieza[]).map(p => (
                <button key={p} type="button" aria-pressed={piezas.includes(p)} onClick={e => alternar(p, e.currentTarget)}>
                  <svg viewBox="0 0 30 30" aria-hidden="true"><path d={ICONOS[p]} /></svg>
                  {PIEZAS[p]}
                </button>
              ))}
            </div>

            <fieldset className={s.modo}>
              <legend>¿Cómo la quieres?</legend>
              {[
                { valor: false, titulo: 'Solo la app', texto: 'Las piezas que escogiste, y ya.' },
                { valor: true, titulo: 'La app con agente', texto: 'La solución completa: además le preguntas a tu negocio por chat. Nosotros lo instalamos y lo manejamos.', suma: `Suma ${pesos(AGENTE.instalacion)} y ${pesos(AGENTE.mensual)} al mes` },
              ].map(o => (
                <label key={o.titulo}>
                  <input type="radio" name="modo" checked={conAgente === o.valor} onChange={() => elegirAgente(o.valor)} />
                  <span><b>{o.titulo}</b>{o.texto}{o.suma && <strong>{o.suma}</strong>}</span>
                </label>
              ))}
            </fieldset>

            <div className={s.pre} aria-live="polite">
              {cotizacion && (
                <>
                  <div><span>Desde, una sola vez</span><b>{pesos(cotizacion.desde)}</b></div>
                  <div><span>Al mes</span><b>{pesos(cotizacion.mensual)}</b></div>
                  <div><span>Lista en</span><b>{cotizacion.semanas} {cotizacion.semanas > 1 ? 'semanas' : 'semana'}</b></div>
                </>
              )}
              <p>{nota(piezas, conAgente)}</p>
            </div>
          </div>

          <div ref={telefono} className={s.tel}>
            <div className={s.pan}>
              <AppDePrueba negocio={negocio} piezas={piezas} nueva={nueva} conAgente={conAgente} />
            </div>
          </div>
        </div>
      </section>

      {children}

      <section className={s.fin} data-fondo="claro" data-sin-boton="">
        <div className={s.dos}>
          <div>
            <h2>Mañana a esta hora puedes estar probándola</h2>
            <p>
              {tocado ? (
                'Este es el mensaje que nos llega, con la app que acabas de armar. Agrega una foto de tu Excel y listo.'
              ) : (
                <>Escríbenos sin importar qué negocio tengas. Si primero <a href="#arma">armas tu app</a>, el mensaje se escribe solo con lo que elijas.</>
              )}
            </p>
          </div>
          <div>
            <p className={s.msj}>{texto}</p>
            <a className={`${s.cta} ${s.enviar}`} href={enlaceWhatsApp(texto)} target="_blank" rel="noopener noreferrer">
              Enviar por WhatsApp
            </a>
            <p className={s.aviso}>También puedes escribirnos al <span>{WHATSAPP_VISIBLE}</span>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
