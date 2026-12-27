import type { Metadata } from 'next'
import Link from 'next/link'
import inicio from '@/components/inicio/inicio.module.css'
import Cabecera from '@/components/layout/Cabecera'
import Pie from '@/components/layout/Pie'
import p from '@/components/paginas/paginas.module.css'
import Servicios from '@/components/servicios/Servicios'
import s from '@/components/servicios/servicios.module.css'
import { MENSAJE_GRANDE, enlaceWhatsApp } from '@/lib/cotizador'
import { SERVICIOS } from '@/lib/servicios'

const BASE_URL = 'https://www.crealitysoft.com'
const TITULO = 'Desarrollo web, CRM, chatbots y apps con IA'
const DESCRIPCION =
  'Páginas web, CRM a la medida, chatbots de WhatsApp, apps móviles y agentes con IA para negocios en Colombia. Mira un ejemplo de cada uno, con y sin IA.'

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: '/servicios' },
  openGraph: {
    type: 'website', locale: 'es_CO', siteName: 'CReality Software', url: '/servicios',
    title: TITULO, description: DESCRIPCION, images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': SERVICIOS.map(x => ({
    '@type': 'Service',
    name: x.nombre,
    description: x.texto,
    url: `${BASE_URL}/servicios#${x.id}`,
    provider: { '@id': `${BASE_URL}/#negocio` },
    areaServed: { '@type': 'Country', name: 'Colombia' },
  })),
}

export default function PaginaServicios() {
  return (
    <div className={inicio.sitio}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Cabecera />
      <main>
        <section className={p.portada} data-fondo="claro">
          <div className={p.ancho}>
            <h1>Webs, CRM, chatbots y apps. Con IA, si te sirve.</h1>
            <p className={p.intro}>Todo funciona sin inteligencia artificial, y a todo se le puede sumar. Prende el interruptor de cada ejemplo y mira qué cambia.</p>
            <ul className={s.indice}>
              {SERVICIOS.map(x => <li key={x.id}><a href={`#${x.id}`}>{x.nombre}</a></li>)}
            </ul>
          </div>
        </section>
        <Servicios />
        <section className={inicio.fin} data-fondo="claro" data-sin-boton="">
          <div className={inicio.dos}>
            <div>
              <h2>¿No sabes cuál necesitas?</h2>
              <p>Cuéntanos qué te quita tiempo y te decimos por dónde empezar. Te damos el precio cerrado antes de arrancar. Si lo tuyo es una app pequeña, <Link href="/#arma">ármala y mira el precio</Link>.</p>
            </div>
            <div>
              <a className={`${inicio.cta} ${inicio.enviar}`} href={enlaceWhatsApp(MENSAJE_GRANDE)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Pie />
    </div>
  )
}
