import Link from 'next/link'
import { Miniatura } from '@/components/dibujos/Edificios'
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
            <li key={p.slug}><Link href={`/${p.slug}`}><Miniatura slug={p.slug} /><span>{p.enlace}</span></Link></li>
          ))}
          {ARTICULOS.map(a => (
            <li key={a.slug}><Link href={`/blog/${a.slug}`}><Miniatura slug={a.slug} /><span>{a.title}</span></Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
