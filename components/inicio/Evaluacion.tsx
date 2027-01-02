'use client'
import { NEGOCIOS, PIEZAS, cotizar, enLista, pesos, type Pieza } from '@/lib/cotizador'
import { MESES_RAZONABLES, PERDIDAS, leerValor, mesesQueCuesta, type Estimado, type Perdida } from '@/lib/evaluacion'
import s from './inicio.module.css'

const IDEA = 'una idea personal'

type Props = {
  /** Vacío mientras el visitante no haya elegido uno. */
  negocio: string
  piezas: Pieza[]
  perdida: Perdida | null
  valor: number
  estimado: Estimado | null
  alNegocio: (negocio: string) => void
  alPerdida: (perdida: Perdida) => void
  alValor: (valor: number) => void
}

function Opciones({ titulo, nombre, opciones, elegida, alElegir }: { titulo: string; nombre: string; opciones: string[]; elegida: string | null; alElegir: (o: string) => void }) {
  return (
    <fieldset className={s.pregunta}>
      <legend>{titulo}</legend>
      <div>
        {opciones.map(o => (
          <label key={o}>
            <input type="radio" name={nombre} checked={elegida === o} onChange={() => alElegir(o)} />
            {o[0].toUpperCase() + o.slice(1)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Resultado({ negocio, piezas, estimado }: Pick<Props, 'negocio' | 'piezas' | 'estimado'>) {
  if (negocio === IDEA)
    return <><h3>Todavía no hay ventas que perder</h3><p>Si apenas tienes la idea, empieza por ver qué llevaría tu app y cuánto cuesta.</p></>
  if (!negocio || !estimado)
    return <p className={s.espera}>Responde las preguntas y aquí ves cuánto se te puede estar yendo al mes.</p>
  if (!estimado.alMes)
    return <><h3>Bien: no se te van ventas</h3><p>Entonces una app no te devuelve plata perdida, te devuelve tiempo. Mira cuánto cuesta y decide si lo vale.</p></>

  const cotizacion = cotizar(piezas)
  const meses = cotizacion && mesesQueCuesta(cotizacion.desde, estimado.alMes)
  return (
    <>
      <p>Se te pueden estar yendo {estimado.masDe ? 'más de' : 'unos'}</p>
      <strong>{pesos(estimado.alMes)}</strong>
      <p>al mes en ventas.</p>
      {cotizacion && meses && (
        <p className={s.contra}>
          Una app con {enLista(piezas.map(p => PIEZAS[p].toLowerCase()))} cuesta desde <b>{pesos(cotizacion.desde)}</b> una sola vez y <b>{pesos(cotizacion.mensual)}</b> al mes.{' '}
          {meses > MESES_RAZONABLES
            ? 'Con esas ventas tardaría más de dos años en compensar. Cuéntanos tu caso antes de gastar: puede que te sirva algo más barato.'
            : meses === 1
              ? 'En un mes se te va lo mismo que vale hacerla.'
              : `En unos ${meses} meses se te va lo mismo que vale hacerla.`}
        </p>
      )}
      <small>Es un estimado con lo que respondiste. Son ventas, no ganancia, y ninguna app las recupera todas.</small>
    </>
  )
}

export default function Evaluacion({ negocio, piezas, perdida, valor, estimado, alNegocio, alPerdida, alValor }: Props) {
  const esIdea = negocio === IDEA
  return (
    <section id="cuanto" className={s.evalua} data-fondo="claro">
      <div className={s.ancho}>
        <div>
          <h2>¿Cuánto se te va por seguir a mano?</h2>
          <Opciones titulo="¿Qué tienes?" nombre="negocio" opciones={Object.keys(NEGOCIOS)} elegida={negocio} alElegir={alNegocio} />
          {!esIdea && (
            <>
              <Opciones titulo="¿Cuántas ventas pierdes al mes por desorden o por no contestar a tiempo?" nombre="perdida" opciones={Object.keys(PERDIDAS)} elegida={perdida} alElegir={alPerdida} />
              {perdida !== 'Ninguna' && (
                <label className={s.valor}>
                  ¿Cuánto vale una venta normal?
                  <input inputMode="numeric" autoComplete="off" placeholder="$80.000" value={valor ? pesos(valor) : ''} onChange={e => alValor(leerValor(e.target.value))} />
                </label>
              )}
            </>
          )}
        </div>
        <div className={s.resultado}>
          <div aria-live="polite"><Resultado negocio={negocio} piezas={piezas} estimado={estimado} /></div>
          {negocio && (esIdea || estimado) && <a className={s.cta} href="#arma">Ver cómo sería tu app</a>}
        </div>
      </div>
    </section>
  )
}
