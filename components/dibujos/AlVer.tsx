'use client'
import { useEffect, useRef } from 'react'

/** Guarda el dibujo en su posición inicial hasta que entra en pantalla. Sin JavaScript se ve ya terminado. */
export default function AlVer({ className, children }: { className?: string; children: React.ReactNode }) {
  const caja = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = caja.current!
    if (el.getBoundingClientRect().top < innerHeight) return
    el.dataset.espera = ''
    const ojo = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      delete el.dataset.espera
      ojo.disconnect()
    }, { threshold: 0.45 })
    ojo.observe(el)
    return () => {
      ojo.disconnect()
      delete el.dataset.espera
    }
  }, [])
  return <span ref={caja} className={className}>{children}</span>
}
