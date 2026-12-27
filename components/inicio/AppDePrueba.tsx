'use client'
import { useEffect, useRef, useState } from 'react'
import { NEGOCIOS, type Pieza } from '@/lib/cotizador'
import s from './inicio.module.css'

function Botones({ nombres, activo, alTocar }: { nombres: string[]; activo?: (i: number) => boolean; alTocar: (i: number) => void }) {
  return (
    <div>
      {nombres.map((nombre, i) => (
        <button key={i} type="button" className={activo?.(i) ? s.si : undefined} aria-pressed={activo?.(i)} onClick={() => alTocar(i)}>
          {nombre}
        </button>
      ))}
    </div>
  )
}

/** La app que el visitante arma: cada pieza responde al toque, sin guardar nada. */
export default function AppDePrueba({ negocio, piezas, nueva, conAgente }: { negocio: string; piezas: Pieza[]; nueva: Pieza | null; conAgente: boolean }) {
  const [inscritos, setInscritos] = useState(23)
  const [pagos, setPagos] = useState([true, false, false])
  const [cita, setCita] = useState(1)
  const [pedido, setPedido] = useState(0)
  const [existencias, setExistencias] = useState(14)
  const [avisar, setAvisar] = useState(true)
  const [preguntado, setPreguntado] = useState(false)
  const hoja = useRef<HTMLDivElement>(null)
  const restaurante = negocio === 'un restaurante'

  useEffect(() => {
    if (nueva || conAgente) hoja.current!.scrollTop = hoja.current!.scrollHeight
  }, [nueva, conAgente, preguntado])

  const contenido: Record<Pieza, React.ReactNode> = {
    ins: <><p>Inscritos <span>{inscritos}</span></p><Botones nombres={['Inscribir a alguien']} alTocar={() => setInscritos(n => n + 1)} /></>,
    pag: (
      <>
        <p>Pagos <span>{pagos.filter(Boolean).length} de 3</span></p>
        <Botones
          nombres={restaurante ? ['Mesa 1', 'Mesa 2', 'Mesa 3'] : ['Ana', 'Luis', 'Sara']}
          activo={i => pagos[i]}
          alTocar={i => setPagos(ps => ps.map((p, j) => (j === i ? !p : p)))}
        />
      </>
    ),
    cit: <><p>Citas de hoy</p><Botones nombres={['9:00', '10:30', '3:00']} activo={i => cita === i} alTocar={setCita} /></>,
    ped: (
      <>
        <p>{restaurante ? 'Pedido de la mesa 4' : 'Pedido de Marta'}</p>
        <Botones nombres={['Nuevo', 'Listo', restaurante ? 'Servido' : 'Enviado']} activo={i => pedido === i} alTocar={setPedido} />
      </>
    ),
    inv: (
      <>
        <p>{restaurante ? 'Limonadas' : negocio === 'una tienda' ? 'Camisetas' : 'Productos'} <span>{existencias}</span></p>
        <Botones nombres={['Quitar', 'Agregar']} alTocar={i => setExistencias(n => Math.max(0, n + (i ? 1 : -1)))} />
      </>
    ),
    rec: <><p>Avisar un día antes</p><Botones nombres={[avisar ? 'Activado' : 'Apagado']} activo={() => avisar} alTocar={() => setAvisar(a => !a)} /></>,
  }

  /** El agente contesta con lo que el visitante haya tocado en las demás piezas. */
  const resumen: Record<Pieza, string> = {
    ins: `Tienes ${inscritos} inscritos.`,
    pag: `Pagaron ${pagos.filter(Boolean).length} de 3.`,
    cit: `Tu cita es a las ${['9:00', '10:30', '3:00'][cita]}.`,
    ped: ['Hay un pedido nuevo.', 'Hay un pedido listo.', 'El pedido ya salió.'][pedido],
    inv: `Quedan ${existencias} en inventario.`,
    rec: avisar ? 'Los recordatorios están activados.' : 'Los recordatorios están apagados.',
  }

  return (
    <div ref={hoja} className={s.hoja} tabIndex={0} role="region" aria-label="Tu app">
      <header>{NEGOCIOS[negocio].app}</header>
      {piezas.length ? (
        piezas.map(p => <div key={p} className={`${s.mod} ${p === nueva ? s.nueva : ''}`}>{contenido[p]}</div>)
      ) : (
        <p className={s.vacio}>Toca una pieza para empezar.</p>
      )}
      {conAgente && piezas.length > 0 && (
        <div className={`${s.mod} ${s.nueva}`}>
          <p>Tu agente</p>
          <Botones nombres={['¿Cómo vamos hoy?']} activo={() => preguntado} alTocar={() => setPreguntado(v => !v)} />
          {preguntado && <p className={s.respuesta} role="status">{piezas.map(p => resumen[p]).join(' ')}</p>}
        </div>
      )}
    </div>
  )
}
