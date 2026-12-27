import type { Metadata } from 'next'
import Image from 'next/image'
import Armador from '@/components/inicio/Armador'
import Historia from '@/components/inicio/Historia'
import s from '@/components/inicio/inicio.module.css'
import Cabecera from '@/components/layout/Cabecera'
import Pie from '@/components/layout/Pie'
import Enlaces from '@/components/paginas/Enlaces'
import { MENSAJE_GRANDE, enlaceWhatsApp } from '@/lib/cotizador'
import dreamSports from '@/public/projects/dreamsports/Mockup_03.png'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Inicio() {
  return (
    <div className={s.sitio}>
      <Cabecera />
      <main>
        <Historia />
        <Armador>
          <section className={s.caso} data-fondo="claro">
            <div className={s.dos}>
              <div>
                <h2>Dream Sports también empezó con hojas de cálculo</h2>
                <p>Hoy sus inscripciones, usuarios y deportistas están en una plataforma propia.</p>
              </div>
              <Image src={dreamSports} alt="Plataforma de Dream Sports en un portátil" sizes="(max-width: 820px) 92vw, 560px" />
            </div>
          </section>
          <Enlaces titulo="Apps a la medida para cada tipo de negocio" />
        </Armador>
        <section className={s.grande} data-fondo="oscuro" data-sin-boton="">
          <div className={s.dos}>
            <div>
              <h2>¿Tienes algo mucho más grande en mente?</h2>
              <p>También ayudamos a negocios medianos. Cuéntanos cómo funciona el tuyo, lo revisamos y te decimos qué podemos hacer.</p>
            </div>
            <a className={s.cta} href={enlaceWhatsApp(MENSAJE_GRANDE)} target="_blank" rel="noopener noreferrer">
              Cuéntanos tu idea
            </a>
          </div>
        </section>
      </main>
      <Pie />
    </div>
  )
}
