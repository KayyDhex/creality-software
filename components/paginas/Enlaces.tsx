import Link from 'next/link'
import { ARTICULOS } from '@/lib/articulos'
import { PAGINAS } from '@/lib/paginas'
import s from './paginas.module.css'

/** Sin estos enlaces, Google solo encontraría las páginas por el mapa del sitio. */
export default function Enlaces({ titulo, actual, children }: { titulo: string; actual?: string; children?: React.ReactNode }) {
  return (
    <section className={s.enlaces} data-fondo="claro">
      <div className={s.ancho}>
        <h2>{titulo}</h2>
        {children}
        <ul>
          {PAGINAS.filter(p => p.slug !== actual).map(p => (
            <li key={p.slug}><Link href={`/${p.slug}`}>{p.enlace}</Link></li>
          ))}
          {ARTICULOS.map(a => (
            <li key={a.slug}><Link href={`/blog/${a.slug}`}>{a.title}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
