import type { Metadata } from 'next'
import Image from 'next/image'
import Armador from '@/components/inicio/Armador'
import Historia from '@/components/inicio/Historia'
import s from '@/components/inicio/inicio.module.css'
import Cabecera from '@/components/layout/Cabecera'
import Pie from '@/components/layout/Pie'
import Enlaces from '@/components/paginas/Enlaces'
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
      </main>
      <Pie />
    </div>
  )
}
