import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import inicio from '@/components/inicio/inicio.module.css'
import Cabecera from '@/components/layout/Cabecera'
import Demo from '@/components/dibujos/Demo'
import { Escena, Miniatura } from '@/components/dibujos/Edificios'
import { DibujoDeSeccion, Local } from '@/components/dibujos/Secciones'
import Torre from '@/components/dibujos/Torre'
import Pie from '@/components/layout/Pie'
import Enlaces from '@/components/paginas/Enlaces'
import s from '@/components/paginas/paginas.module.css'
import { PIEZAS, cotizar, enLista, enlaceWhatsApp, pesos, type Pieza } from '@/lib/cotizador'
import { DEMOS } from '@/lib/demos'
import { PAGINAS } from '@/lib/paginas'

const BASE_URL = 'https://www.crealitysoft.com'

type Props = { params: Promise<{ pagina: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return PAGINAS.map(p => ({ pagina: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pagina } = await params
  const p = PAGINAS.find(x => x.slug === pagina)
  if (!p) return {}
  return {
    title: p.titulo,
    description: p.descripcion,
    alternates: { canonical: `/${p.slug}` },
    openGraph: {
      type: 'website',
      locale: 'es_CO',
      siteName: 'CReality Software',
      url: `/${p.slug}`,
      title: p.titulo,
      description: p.descripcion,
      images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    },
  }
}

const enSemanas = (n: number) => `${n} ${n > 1 ? 'semanas' : 'semana'}`
const nombres = (piezas: Pieza[]) => enLista(piezas.map(x => PIEZAS[x].toLowerCase()))

function Precio({ piezas }: { piezas: Pieza[] }) {
  const c = cotizar(piezas)!
  return (
    <>
      <h2>Con {nombres(piezas)}</h2>
      <dl className={s.cifras}>
        <div><dt>Desde, una sola vez</dt><dd>{pesos(c.desde)}</dd></div>
        <div><dt>Al mes</dt><dd>{pesos(c.mensual)}</dd></div>
        <div><dt>Lista en</dt><dd>{enSemanas(c.semanas)}</dd></div>
      </dl>
    </>
  )
}

function Comparacion() {
  return (
    <>
      <h2>Ejemplos con precio</h2>
      <table className={s.tabla}>
        <thead>
          <tr><th scope="col">App</th><th scope="col">Desde, una vez</th><th scope="col">Lista en</th></tr>
        </thead>
        <tbody>
          {PAGINAS.filter(p => p.piezas).map(p => {
            const c = cotizar(p.piezas!)!
            return (
              <tr key={p.slug}>
                <th scope="row">
                  <span className={s.conLocal}>
                    <Miniatura slug={p.slug} />
                    <span><Link href={`/${p.slug}`}>{p.enlace}</Link><small>Con {nombres(p.piezas!)}</small></span>
                  </span>
                </th>
                <td>{pesos(c.desde)}</td>
                <td>{enSemanas(c.semanas)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p>Todas tienen una mensualidad de {pesos(cotizar(['ins'])!.mensual)}, que cubre servidor, copias de seguridad y arreglos.</p>
    </>
  )
}

export default async function PaginaDeBusqueda({ params }: Props) {
  const { pagina } = await params
  const p = PAGINAS.find(x => x.slug === pagina)
  if (!p) notFound()

  const url = `${BASE_URL}/${p.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: p.enlace, item: url },
        ],
      },
      {
        '@type': 'Service',
        name: p.titulo,
        description: p.descripcion,
        url,
        provider: { '@id': `${BASE_URL}/#negocio` },
        areaServed: { '@type': 'Country', name: 'Colombia' },
      },
    ],
  }

  return (
    <div className={inicio.sitio}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Cabecera />
      <main>
        <section className={`${s.portada} ${s.conEscena} ${p.slug === 'desarrollo-de-software-facatativa' ? s.conPueblo : ''}`} data-fondo="claro">
          <div className={s.ancho}>
            <div>
            <nav className={s.miga} aria-label="Ruta"><Link href="/">Inicio</Link> / {p.enlace}</nav>
            <h1>{p.h1}</h1>
            <p className={s.intro}>{p.intro}</p>
            <div className={s.botones}>
              <a className={inicio.cta} href={enlaceWhatsApp(p.mensaje)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
              <Link href="/#arma">Armar mi app y ver el precio</Link>
            </div>
            </div>
            <div className={s.escena}>{p.slug === 'cuanto-cuesta-una-app' ? <Torre /> : <Escena slug={p.slug} />}</div>
          </div>
        </section>

        <section className={s.precio} data-fondo="oscuro">
          <div className={s.ancho}>
            {p.piezas ? <Precio piezas={p.piezas} /> : <Comparacion />}
            {p.piezas && <p>Incluye tus datos ya cargados y una videollamada para enseñarle a tu equipo. Te damos el precio cerrado antes de empezar. <Link href="/cuanto-cuesta-una-app">Mira de qué depende el precio</Link>.</p>}
          </div>
        </section>

        <div className={`${s.ancho} ${s.cuerpo}`} data-fondo="claro">
          {p.secciones.map(sec => {
            const alLado = sec.dibujo && !sec.puntos
            const texto = (
              <>
                <h2>{sec.titulo}</h2>
                {sec.texto && <p>{sec.texto}</p>}
                {sec.enlace && <p className={s.mas}><Link href={sec.enlace[1]}>{sec.enlace[0]}</Link></p>}
              </>
            )
            return (
              <section key={sec.titulo} className={alLado ? s.alLado : undefined}>
                {alLado ? <div>{texto}</div> : texto}
                {alLado && <DibujoDeSeccion nombre={sec.dibujo!} />}
                {sec.puntos && sec.dibujo === 'demo' && <Demo puntos={sec.puntos} pantallas={DEMOS[p.slug]} />}
                {sec.puntos && sec.dibujo !== 'demo' && (
                  <ul className={s.puntos}>
                    {sec.puntos.map(([t, d], i) => <li key={t}>{sec.locales && <Local slug={sec.locales[i]} />}<h3>{t}</h3><p>{d}</p></li>)}
                  </ul>
                )}
              </section>
            )
          })}
          <section>
            <h2>Preguntas frecuentes</h2>
            <dl className={s.preguntas}>
              {p.preguntas.map(([q, r]) => <div key={q}><dt>{q}</dt><dd>{r}</dd></div>)}
            </dl>
          </section>
        </div>

        <Enlaces titulo="También puedes mirar" actual={p.slug} />

        <section className={inicio.fin} data-fondo="claro" data-sin-boton="">
          <div className={`${inicio.dos} ${s.cierre}`}>
            <div>
              <h2>Cuéntanos cómo lo haces hoy</h2>
              <p>Mándanos una foto de tu Excel o de tu cuaderno y te decimos si vale la pena hacerle una app. Somos de Facatativá y trabajamos con negocios de toda Colombia.</p>
            </div>
            <div>
              <a className={`${inicio.cta} ${inicio.enviar}`} href={enlaceWhatsApp(p.mensaje)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Pie />
    </div>
  )
}
