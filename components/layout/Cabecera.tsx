'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import s from '@/components/inicio/inicio.module.css'

const enlaces = [
  { href: '/servicios', texto: 'Servicios', icono: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13v7M13 16.5h7' },
  { href: '/casos', texto: 'Casos', icono: 'M3 8h18v12H3zM8 8V4h8v4M3 13h18' },
].map(e => (
  <Link key={e.href} href={e.href}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={e.icono} /></svg>
    {e.texto}
  </Link>
))

const COLOR = { claro: '#fff', oscuro: '#001d4a' }

/** El color del bloque; si no pinta uno propio, el que le toca por ser claro u oscuro. */
function colorDe(el: HTMLElement) {
  const color = getComputedStyle(el).backgroundColor
  return color === 'rgba(0, 0, 0, 0)' ? COLOR[el.dataset.fondo as keyof typeof COLOR] : color
}

/**
 * Toma el color y el botón de la sección que tiene debajo: `data-fondo` y `data-sin-boton`.
 * También toma su color, translúcido y borroso, para que los textos no se crucen con el logo al bajar.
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
      setFondo(quieta ? 'transparent' : colorDe(debajo))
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
    <header className={`${s.cab} ${oscuro ? s.oscuro : ''} ${sinBoton ? s.sinBoton : ''}`} style={{ '--fondo': fondo, '--borroso': fondo === 'transparent' ? '0px' : '16px' } as React.CSSProperties}>
      <Link href="/" aria-label="CReality Software, inicio">
        {/* eslint-disable-next-line @next/next/no-img-element -- un SVG no gana nada con next/image */}
        <img className={s.azul} src="/logos/Logo general.svg" alt="" width={146} height={46} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.blanco} src="/logos/Logo blanco.svg" alt="" width={146} height={46} />
      </Link>
      <div className={s.derecha}>
        <nav className={s.nav} aria-label="Principal">{enlaces}</nav>
        <Link className={s.cta} href="/#arma" tabIndex={sinBoton ? -1 : undefined}>Arma tu app</Link>
        <button type="button" className={s.abrir} popoverTarget="menu" aria-label="Menú">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18" /><path d="M3 12h18" /><path d="M3 18h18" /></svg>
        </button>
        <nav id="menu" popover="auto" className={s.menu} aria-label="Menú">{enlaces}</nav>
      </div>
    </header>
  )
}
