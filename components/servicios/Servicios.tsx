'use client'
import Link from 'next/link'
import { useState } from 'react'
import inicio from '@/components/inicio/inicio.module.css'
import { CASOS } from '@/lib/casos'
import { enlaceWhatsApp } from '@/lib/cotizador'
import { SERVICIOS } from '@/lib/servicios'
import { MUESTRAS } from './Muestras'
import s from './servicios.module.css'

/** Un solo interruptor para todas las muestras: quien lo prende en una ya ve las demás con IA. */
export default function Servicios() {
  const [ia, setIa] = useState(false)
  return SERVICIOS.map(x => {
    const Muestra = MUESTRAS[x.id]
    const esAgente = x.id === 'agentes'
    const caso = CASOS.find(c => c.slug === x.caso)
    return (
      <section key={x.id} id={x.id} className={`${s.servicio} ${esAgente ? s.noche : ''}`} data-fondo={esAgente ? 'oscuro' : 'claro'}>
        <div className={s.par}>
          <div>
            <p className={s.nombre}>{x.nombre}</p>
            <h2>{x.titulo}</h2>
            <p>{x.texto}</p>
            <p className={s.ia}>{!esAgente && <b>Con IA: </b>}{x.ia}</p>
            <div className={s.botones}>
              <a className={inicio.cta} href={enlaceWhatsApp(x.mensaje)} target="_blank" rel="noopener noreferrer">Preguntar por WhatsApp</a>
              {caso && <Link href={`/casos#${caso.slug}`}>{caso.estado === 'En camino' ? 'Mira el que estamos preparando' : `Mira el caso de ${caso.nombre}`}</Link>}
            </div>
          </div>
          <div className={s.escena}>
            <div className={s.control}>
              <span>Ejemplo</span>
              {!esAgente && (
                <button type="button" role="switch" aria-checked={ia} aria-label={`Ver el ejemplo de ${x.nombre} con IA`} onClick={() => setIa(!ia)}>
                  Con IA<i />
                </button>
              )}
            </div>
            <div aria-live="polite"><Muestra ia={ia} /></div>
          </div>
        </div>
      </section>
    )
  })
}
