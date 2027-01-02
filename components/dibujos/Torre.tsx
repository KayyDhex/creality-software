'use client'
import { useState } from 'react'
import { PIEZAS, cotizar, pesos, type Pieza } from '@/lib/cotizador'
import s from './dibujos.module.css'

const PISO = 42
const COLORES = [['#fff', '#001d4a'], ['#5a93b7', '#001d4a'], ['#001d4a', '#fff']]
const TODAS = Object.keys(PIEZAS) as Pieza[]

/** Cada pieza es un piso: la torre crece y el precio también. */
export default function Torre() {
  const [piezas, setPiezas] = useState<Pieza[]>(['ped', 'pag', 'inv'])
  const c = cotizar(piezas)
  const tocar = (p: Pieza) => setPiezas(ps => (ps.includes(p) ? ps.filter(x => x !== p) : [...ps, p]))
  const techo = 340 - (piezas.length + 1) * PISO

  return (
    <div className={s.torre}>
      <div>
        <div className={s.pisos} role="group" aria-label="Piezas de la app">
          {TODAS.map(p => (
            <button key={p} type="button" aria-pressed={piezas.includes(p)} onClick={() => tocar(p)}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d={piezas.includes(p) ? 'M4 10.500l4 4 8-9' : 'M10 4v12M4 10h12'} /></svg>
              {PIEZAS[p]}
            </button>
          ))}
        </div>
        <p className={s.total} role="status">
          {c ? <><span>Desde</span> <b key={c.desde}>{pesos(c.desde)}</b> <span>Lista en {c.semanas} {c.semanas > 1 ? 'semanas' : 'semana'}</span></>
            : <span>{piezas.length ? 'Solo para recordatorios, una app ya hecha te sale mejor.' : 'Toca una pieza para levantar tu app.'}</span>}
        </p>
      </div>
      <svg viewBox="0 0 240 340" aria-hidden="true">
        <path d="M20 298h200v42H20z" fill="#001d4a" />
        <path d="M104 310h32v30h-32z" fill="#ffb71b" />
        {piezas.map((p, i) => {
          const [muro, letra] = COLORES[i % 3]
          return (
            <g key={p} className={s.piso} style={{ transform: `translateY(${298 - (i + 1) * PISO}px)` }}>
              <g className={s.cae}>
                <path d={`M28 0h184v${PISO + 0.5}H28z`} fill={muro} />
                <text x="120" y="28" textAnchor="middle" fontSize="19" fontWeight="750" fill={letra}>{PIEZAS[p]}</text>
              </g>
            </g>
          )
        })}
        <g className={s.piso} style={{ transform: `translateY(${techo}px)` }}>
          <path d="M20 -10h200v10H20z" fill="#001d4a" />
          <path d="M120 -10v-32" stroke="#001d4a" strokeWidth="4" />
          <path d="M122 -42h30l-7 8 7 8h-30z" fill="#ffb71b" />
        </g>
      </svg>
    </div>
  )
}
