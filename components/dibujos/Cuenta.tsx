'use client'
import { useState } from 'react'
import { pesos } from '@/lib/cotizador'
import { horasAlMes } from '@/lib/demos'
import s from './dibujos.module.css'

/** La cuenta del artículo, para hacerla con los números propios. */
export default function Cuenta() {
  const [minutos, setMinutos] = useState(40)
  const [valor, setValor] = useState(10_000)
  const horas = horasAlMes(minutos)
  return (
    <span className={s.cuenta}>
      <label>
        <span>Minutos al día copiando, buscando y corrigiendo <b>{minutos}</b></span>
        <input type="range" min={10} max={180} step={5} value={minutos} onChange={e => setMinutos(+e.target.value)} />
      </label>
      <label>
        <span>Lo que vale una hora de ese trabajo <b>{pesos(valor)}</b></span>
        <input type="range" min={5000} max={60000} step={1000} value={valor} onChange={e => setValor(+e.target.value)} />
      </label>
      <output>
        <span>Al mes son unas <b>{horas} horas</b></span>
        <strong>{pesos(horas * valor)}</strong>
      </output>
      <small>Con 26 días de trabajo al mes. Los valores son un ejemplo: mueve las barras con los tuyos.</small>
    </span>
  )
}
