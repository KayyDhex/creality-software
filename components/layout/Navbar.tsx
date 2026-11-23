'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Soluciones', href: '#servicios' },
  { label: 'Desafíos', href: '#desafios' },
  { label: 'Metodología', href: '#proceso' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Blog', href: '/blog' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={scrolled ? {
          backdropFilter: 'blur(16px)',
          background: 'rgba(0,18,46,0.88)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        } : { background: 'transparent' }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }} aria-label="CReality Software - Inicio">
            <img src="/logos/Logo blanco.svg" alt="CReality Software" height={34} style={{ height: 34, width: 'auto' }} />
          </Link>
          
          <div className="hidden md:flex items-center gap-7">
            {links.map(l => {
              const isPage = l.href.startsWith('/')
              return isPage ? (
                <Link
                  key={l.href}
                  href={l.href}
                  className="nav-link text-xs uppercase tracking-wider font-semibold transition-colors hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }}
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  className="nav-link text-xs uppercase tracking-wider font-semibold transition-colors hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }}
                >
                  {l.label}
                </a>
              )
            })}
            <a
              href="#contacto"
              className="btn-shimmer px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider font-bold shadow-md"
              style={{ background: 'var(--grad-cta)', color: '#001d4a', textDecoration: 'none' }}
            >
              Hablemos
            </a>
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              className="w-72 h-full flex flex-col gap-6 p-8 pt-24 shadow-2xl"
              style={{ background: 'var(--cr-dark)' }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {links.map(l => {
                const isPage = l.href.startsWith('/')
                return isPage ? (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="text-base font-semibold text-white/90 hover:text-white transition-colors"
                    style={{ textDecoration: 'none' }}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                ) : (
                  <a
                    key={l.href}
                    href={l.href}
                    className="text-base font-semibold text-white/90 hover:text-white transition-colors"
                    style={{ textDecoration: 'none' }}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </a>
                )
              })}
              <a
                href="#contacto"
                className="btn-shimmer px-5 py-3 rounded-lg text-sm font-bold text-center mt-6 shadow-md"
                style={{ background: 'var(--grad-cta)', color: '#001d4a', textDecoration: 'none' }}
                onClick={() => setOpen(false)}
              >
                Hablemos de tu proyecto
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
