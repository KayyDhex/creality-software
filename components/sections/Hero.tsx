'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Play, ChevronDown, Layers, Cpu, Cloud } from 'lucide-react'

const TICKER = [
  'Desarrollo a Medida · Infraestructura · Arquitectura',
  'Soluciones End-to-End con Todo Integrado',
  'Expertos Senior · Calidad Global · Cero Burocracia',
]

const cards = [
  {
    icon: Layers,
    title: 'Arquitectura de Sistemas',
    tag: 'High-Scale',
    code: `// Event-Driven & Microservices Core
API Gateway → Event Bus (Kafka/SQS)
      ├── OrderService → Distributed Cache
      ├── BillingEngine (Go / Clean Arch)
      └── Worker Pods (K8s Auto-Scale)`,
  },
  {
    icon: Cpu,
    title: 'Desarrollo de Software a Medida',
    tag: 'Custom Core',
    code: `// Domain-Driven Business Logic
export class EnterpriseEngine<T> {
  async processTransaction(req: Context): Promise<Result> {
    await this.security.verifyZeroTrust(req)
    return this.telemetry.trace(() => this.exec(req))
  }
}`,
  },
  {
    icon: Cloud,
    title: 'Infraestructura Cloud & DevOps',
    tag: 'Multi-Cloud IaC',
    code: `$ terraform apply -auto-approve

  + aws_eks_cluster.production (Multi-AZ)
  + aws_rds_aurora_cluster.global_db
  + aws_wafv2_web_acl.protection_shield

Apply complete! 0 downtime deployment ✓`,
  },
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [tick, setTick] = useState(0)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 40, damping: 18 })
  const springY = useSpring(mouseY, { stiffness: 40, damping: 18 })

  // Ticker rotation
  useEffect(() => {
    const t = setInterval(() => setTick(n => (n + 1) % TICKER.length), 3200)
    return () => clearInterval(t)
  }, [])

  // Mouse parallax
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect()
      if (!rect) return
      mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width * 8)
      mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height * 8)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 md:py-32"
      style={{ background: 'var(--grad-hero)' }}
    >
      {/* Noise grain */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.035, zIndex: 0 }}>
        <svg width="100%" height="100%">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, rgba(69,132,171,0.22) 1px, transparent 1px)',
        backgroundSize: '36px 36px', zIndex: 0,
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center w-full">

        {/* LEFT 7 cols */}
        <div className="lg:col-span-7">

          {/* Ticker badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-8 overflow-hidden"
            style={{ border: '1px solid rgba(69,132,171,0.4)', background: 'rgba(69,132,171,0.12)', height: 36 }}>
            <span className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse" style={{ background: 'var(--cr-cta)' }} />
            <div className="relative overflow-hidden" style={{ height: 20, minWidth: 280 }}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={tick}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 top-0 text-xs sm:text-sm font-medium whitespace-nowrap"
                  style={{ color: 'rgba(255,255,255,0.85)' }}
                >
                  {TICKER[tick]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-white mb-6"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(36px, 4.8vw, 58px)', lineHeight: 1.15, letterSpacing: '-0.03em' }}
          >
            Soluciones de software a medida con{' '}
            <span className="relative inline-block" style={{ color: 'var(--cr-accent)' }}>
              todo integrado
              <svg className="absolute -bottom-1 left-0 w-full" height="5" viewBox="0 0 120 5" preserveAspectRatio="none">
                <path d="M0 3 Q30 1 60 3 Q90 5 120 3" stroke="var(--cr-accent)" strokeWidth="2" fill="none"
                  strokeDasharray="130" strokeDashoffset="130"
                  style={{ animation: 'drawLine 0.8s ease forwards 0.8s' }} />
              </svg>
              <style>{`@keyframes drawLine { to { stroke-dashoffset: 0; } }`}</style>
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mb-10 max-w-xl"
            style={{ color: 'rgba(255,255,255,0.72)', fontSize: 17, lineHeight: 1.7 }}
          >
            Diseñamos, construimos y escalamos plataformas digitales empresariales. Unificamos{' '}
            <strong className="text-white font-semibold">desarrollo de software a medida</strong>,{' '}
            <strong className="text-white font-semibold">infraestructura cloud resiliente</strong> y{' '}
            <strong className="text-white font-semibold">arquitectura de alta disponibilidad</strong> bajo un solo equipo de expertos senior.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <a href="#contacto" className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold group shadow-lg"
              style={{ background: 'var(--grad-cta)', color: '#001d4a' }}>
              Iniciar proyecto
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#servicios" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold text-white transition-colors hover:bg-white/10"
              style={{ border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.06)' }}>
              <Play size={14} fill="white" /> Conocer capacidades
            </a>
          </motion.div>

          {/* Stats / Credentials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/10"
          >
            {[
              { top: 'Todo Integrado', bottom: 'Dev + Cloud + Arquitectura' },
              { top: 'Multi-Cloud', bottom: 'AWS · GCP · Azure' },
              { top: '99.99%', bottom: 'Diseño de alta resiliencia' },
              { top: '100% Tuyo', bottom: 'Cero vendor lock-in' },
            ].map((s, i) => (
              <div key={i}>
                <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--cr-white)' }}>{s.top}</p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{s.bottom}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT 5 cols — High-tech architecture cards */}
        <motion.div className="hidden lg:flex lg:col-span-5 flex-col gap-4" style={{ x: springX, y: springY }}>
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={i}
                className="rounded-xl p-5"
                style={{
                  marginLeft: i === 1 ? 20 : i === 2 ? 8 : 0,
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
                  border: '1px solid rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 12px 36px rgba(0,0,0,0.35)',
                }}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <Icon size={16} style={{ color: 'var(--cr-accent)' }} />
                    <p className="text-xs font-bold text-white tracking-wide" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {card.title}
                    </p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                    style={{ background: 'rgba(69,132,171,0.2)', color: 'var(--cr-accent)', border: '1px solid rgba(69,132,171,0.3)' }}>
                    {card.tag}
                  </span>
                </div>
                <pre className="text-xs leading-relaxed whitespace-pre-wrap font-mono" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  {card.code}
                </pre>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <ChevronDown size={22} style={{ color: 'rgba(255,255,255,0.35)' }} />
      </motion.div>
    </section>
  )
}
