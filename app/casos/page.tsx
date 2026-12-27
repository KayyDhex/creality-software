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
  'Trabajos de CReality Software: la plataforma web de Dream Sports, la app para iPhone de Tracktech y Aula, una plataforma para clases con notas y asistencia.'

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
            <h1>Lo que ya hicimos</h1>
            <p className={p.intro}>Qué pasaba antes, qué construimos y qué se puede hacer ahora.</p>
          </div>
        </section>
        {CASOS.map(c => {
          const imagen = IMAGENES[c.slug]
          const foto = imagen && <Image src={imagen.src} alt={imagen.alt} sizes="(max-width: 820px) 92vw, 560px" />
          return (
            <article key={c.slug} id={c.slug} className={s.caso} data-fondo="claro">
              <div className={`${s.par} ${imagen ? '' : s.solo}`}>
                <div>
                  <p className={s.tipo}>{c.tipo}</p>
                  <h2>{c.titulo}</h2>
                  <div className={s.texto}><p>{c.antes}</p><p>{c.hicimos}</p></div>
                  <ul className={s.puntos}>{c.puntos.map(x => <li key={x}>{x}</li>)}</ul>
                  {(c.sitio || c.enlace) && (
                    <p className={s.mas}>
                      {c.sitio && <a href={c.sitio} target="_blank" rel="noopener">Visitar el sitio de {c.nombre}</a>}
                      {c.enlace && <Link href={c.enlace.href}>{c.enlace.texto}</Link>}
                    </p>
                  )}
                </div>
                {foto && (
                  <div className={`${s.imagen} ${MARCO[c.slug] ?? ''}`}>
                    {c.sitio ? <a href={c.sitio} target="_blank" rel="noopener" aria-label={`Visitar el sitio de ${c.nombre}`}>{foto}</a> : foto}
                  </div>
                )}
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
