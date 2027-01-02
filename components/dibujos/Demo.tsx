'use client'
import { useEffect, useRef, useState } from 'react'
import type { Pantalla } from '@/lib/demos'
import s from './dibujos.module.css'

const PAUSA = 3600

/** Los puntos de la página mandan sobre el celular. Se pasan solos una vez y se quedan quietos si alguien toca. */
export default function Demo({ puntos, pantallas }: { puntos: [string, string][]; pantallas: Pantalla[] }) {
  const [actual, setActual] = useState(0)
  const [corre, setCorre] = useState(false)
  const caja = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ojo = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setCorre(true)
      ojo.disconnect()
    }, { threshold: 0.5 })
    ojo.observe(caja.current!)
    return () => ojo.disconnect()
  }, [])

  useEffect(() => {
    if (!corre || actual === pantallas.length - 1) return
    const t = setTimeout(() => setActual(actual + 1), PAUSA)
    return () => clearTimeout(t)
  }, [corre, actual, pantallas.length])

  const escoger = (i: number) => {
    setCorre(false)
    setActual(i)
  }
  const p = pantallas[actual]

  return (
    <div ref={caja} className={s.demo}>
      <ul>
        {puntos.map(([titulo, texto], i) => (
          <li key={titulo} className={i === actual ? s.activo : undefined}>
            <h3><button type="button" aria-pressed={i === actual} onClick={() => escoger(i)}>{titulo}</button></h3>
            <p>{texto}</p>
          </li>
        ))}
      </ul>
      <div className={s.fondo} aria-hidden="true">
        <div className={s.celular}>
          <div key={actual} className={s.pantalla}>
            <header><span>{p.titulo}</span>{p.grande && <strong>{p.grande}</strong>}</header>
            {p.filas.map((f, i) => {
              const estilo = { '--d': `${0.08 + i * 0.09}s` } as React.CSSProperties
              if (f.voz) return <p key={i} className={`${s.fila} ${s[f.voz]}`} style={estilo}>{f.texto.endsWith('.jpg') ? <Cuaderno /> : f.texto}</p>
              return (
                <div key={i} className={`${s.fila} ${s.renglon}`} style={estilo}>
                  <span>{f.texto}{f.sub && <small>{f.sub}</small>}</span>
                  <span className={`${s.dato} ${f.nuevo ? s.nuevo : ''}`}>
                    {f.antes && <i>{f.antes}</i>}
                    <b className={f.antes ? s.despues : undefined}>{f.dato}</b>
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

const Cuaderno = () => (
  <svg viewBox="0 0 180 104" className={s.cuaderno}>
    <path d="M0 0h180v104H0z" fill="#5a93b7" />
    <g transform="rotate(-5 90 52)">
      <path d="M26 12h128v92H26z" fill="#fff" />
      <path d="M26 34h128M26 52h128M26 70h128M26 88h128" stroke="#b0d4e7" strokeWidth="2" />
      <path d="M40 30c8-8 10 4 18-2s10 2 16-2M40 48c10-6 14 4 24-2s14 2 22-2M40 66c6-6 12 2 18-2M40 84c10-6 14 4 24-2M120 30c4-6 8 2 14-2M120 48c4-6 8 2 14-2M116 66c6-6 12 2 20-2" stroke="#001d4a" strokeWidth="2.500" fill="none" strokeLinecap="round" />
      <path d="M36 66h64" stroke="#ffb71b" strokeWidth="3" />
    </g>
  </svg>
)
