import Link from 'next/link'
import { SERVICIOS } from '@/lib/servicios'
import s from './servicios.module.css'

/** En el inicio solo se nombran los servicios; el detalle vive en su página. */
export default function Adelanto() {
  return (
    <section className={s.adelanto} data-fondo="claro">
      <div className={s.ancho}>
        <div>
          <h2>También hacemos webs, CRM y chatbots</h2>
          <p>Y a cualquiera le sumamos inteligencia artificial, si de verdad te ahorra trabajo.</p>
        </div>
        <ul>
          {SERVICIOS.map(x => (
            <li key={x.id}><Link href={`/servicios#${x.id}`}><b>{x.nombre}</b><span>{x.corto}</span></Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
