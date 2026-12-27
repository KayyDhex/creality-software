import type { Metadata } from 'next'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import s from '@/components/casos/casos.module.css'
import inicio from '@/components/inicio/inicio.module.css'
import Cabecera from '@/components/layout/Cabecera'
import Pie from '@/components/layout/Pie'
import p from '@/components/paginas/paginas.module.css'
import { CASOS } from '@/lib/casos'
import { MENSAJE_GENERAL, enlaceWhatsApp } from '@/lib/cotizador'
import aula from '@/public/projects/aula/clase.png'
import dreamSports from '@/public/projects/dreamsports/Mockup_04.png'
import tracktech from '@/public/projects/tracktech/Mockup.png'

const TITULO = 'Casos: Dream Sports, Tracktech y más'
const DESCRIPCION =
  'Trabajos de CReality Software: la plataforma web de Dream Sports, la app para iPhone de Tracktech, nuestra plataforma de clases y lo que viene en camino.'

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: '/casos' },
  openGraph: {
    type: 'website', locale: 'es_CO', siteName: 'CReality Software', url: '/casos',
    title: TITULO, description: DESCRIPCION, images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

/** Solo imágenes del trabajo real; sin una, el caso va en texto. */
const IMAGENES: Record<string, { src: StaticImageData; alt: string }> = {
  'dream-sports': { src: dreamSports, alt: 'Página web de Dream Sports en un portátil' },
  tracktech: { src: tracktech, alt: 'Pantalla de ingreso de la app de Tracktech en un iPhone' },
  aula: { src: aula, alt: 'Una clase en Aula, con sus diapositivas y el control de asistencia' },
}

/** El portátil trae mucho aire alrededor; la captura de Aula no trae marco. */
const MARCO: Record<string, string> = { 'dream-sports': s.portatil, aula: s.captura }

export default function PaginaCasos() {
  return (
    <div className={inicio.sitio}>
      <Cabecera />
      <main>
        <section className={p.portada} data-fondo="claro">
          <div className={p.ancho}>
            <h1>Lo que ya hicimos y lo que viene</h1>
            <p className={p.intro}>Clientes, proyectos propios y lo que estamos preparando. Cada uno dice qué es.</p>
          </div>
        </section>
        {CASOS.map(c => {
          const imagen = IMAGENES[c.slug]
          const camino = c.estado === 'En camino'
          return (
            <article key={c.slug} id={c.slug} className={`${s.caso} ${camino ? s.camino : ''}`} data-fondo={camino ? 'oscuro' : 'claro'}>
              <div className={`${s.par} ${imagen ? '' : s.solo}`}>
                <div>
                  <p className={s.estado}><b>{c.estado}</b>{c.tipo}</p>
                  <h2>{c.titulo}</h2>
                  <div className={s.texto}><p>{c.antes}</p><p>{c.hicimos}</p></div>
                  <ul className={s.puntos}>{c.puntos.map(x => <li key={x}>{x}</li>)}</ul>
                  {c.enlace && <Link className={s.mas} href={c.enlace.href}>{c.enlace.texto}</Link>}
                </div>
                {imagen && <div className={`${s.imagen} ${MARCO[c.slug] ?? ''}`}><Image src={imagen.src} alt={imagen.alt} sizes="(max-width: 820px) 92vw, 560px" /></div>}
              </div>
            </article>
          )
        })}
        <section className={inicio.fin} data-fondo="claro" data-sin-boton="">
          <div className={inicio.dos}>
            <div>
              <h2>El siguiente caso puede ser el tuyo</h2>
              <p>Cuéntanos cómo trabajas hoy. Si quieres ver opciones primero, <Link href="/servicios">mira los servicios</Link>.</p>
            </div>
            <div>
              <a className={`${inicio.cta} ${inicio.enviar}`} href={enlaceWhatsApp(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Pie />
    </div>
  )
}
