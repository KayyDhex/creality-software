'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import s from '@/components/inicio/inicio.module.css'

const enlaces = [['/servicios', 'Servicios'], ['/casos', 'Casos']].map(([href, texto]) => <Link key={href} href={href}>{texto}</Link>)

/**
 * Toma el color y el botón de la sección que tiene debajo: `data-fondo` y `data-sin-boton`.
 * También pinta su mismo fondo, para que los textos no se crucen con el logo al bajar.
 * Una sección con `data-fija` no lo necesita mientras su escena siga quieta en pantalla.
 */
export default function Cabecera({ oscura = false }: { oscura?: boolean }) {
  const [oscuro, setOscuro] = useState(oscura)
  const [sinBoton, setSinBoton] = useState(false)
  const [fondo, setFondo] = useState('transparent')

  useEffect(() => {
    const mirar = () => {
      const debajo = [...document.querySelectorAll<HTMLElement>('[data-fondo]')].find(el => {
        const r = el.getBoundingClientRect()
        return r.top <= 40 && r.bottom > 40
      })
      if (!debajo) return
      setOscuro(debajo.dataset.fondo === 'oscuro')
      setSinBoton('sinBoton' in debajo.dataset)
      const quieta = 'fija' in debajo.dataset && debajo.getBoundingClientRect().bottom >= innerHeight
      setFondo(quieta ? 'transparent' : getComputedStyle(debajo).backgroundColor)
    }
    mirar()
    addEventListener('scroll', mirar, { passive: true })
    addEventListener('cambio-de-fondo', mirar)
    return () => {
      removeEventListener('scroll', mirar)
      removeEventListener('cambio-de-fondo', mirar)
    }
  }, [])

  return (
    <header className={`${s.cab} ${oscuro ? s.oscuro : ''} ${sinBoton ? s.sinBoton : ''}`} style={{ backgroundColor: fondo }}>
      <Link href="/" aria-label="CReality Software, inicio">
        {/* eslint-disable-next-line @next/next/no-img-element -- un SVG no gana nada con next/image */}
        <img className={s.azul} src="/logos/Logo general.svg" alt="" width={146} height={46} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.blanco} src="/logos/Logo blanco.svg" alt="" width={146} height={46} />
      </Link>
      <div className={s.derecha}>
        <nav className={s.nav} aria-label="Principal">{enlaces}</nav>
        <Link className={s.cta} href="/#arma" tabIndex={sinBoton ? -1 : undefined}>Arma tu app</Link>
        <button type="button" className={s.abrir} popoverTarget="menu">Menú</button>
        <nav id="menu" popover="auto" className={s.menu} aria-label="Menú">{enlaces}</nav>
      </div>
    </header>
  )
}
