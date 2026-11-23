'use client'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react'

const challenges = [
  {
    title: 'Silos entre desarrollo e infraestructura',
    desc: 'Contratas una agencia para el código y otro proveedor para los servidores. Cuando el sistema falla o cae en producción, nadie asume la responsabilidad.',
    tag: 'Falta de integración',
  },
  {
    title: 'Software sin arquitectura para escalar',
    desc: 'Soluciones construidas como parches rápidos que no soportan alta concurrencia ni volumen de datos, convirtiéndose en una deuda técnica insostenible.',
    tag: 'Fragilidad técnica',
  },
  {
    title: 'Facturas de nube descontroladas',
    desc: 'Servicios de AWS, GCP o Azure sobredimensionados por falta de arquitecturas serverless o microservicios optimizados, quemando presupuesto innecesario.',
    tag: 'Ineficiencia FinOps',
  },
  {
    title: 'Código opaco sin soberanía técnica',
    desc: 'Entregables que funcionan como "cajas negras": sin documentación de arquitectura, sin pipelines de CI/CD reproducibles y con vendor lock-in asfixiante.',
    tag: 'Dependencia crítica',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

export default function Problem() {
  return (
    <section id="desafios" className="py-28" style={{ background: 'var(--cr-dark)' }}>
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Top Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(236,164,0,0.12)', color: 'var(--cr-cta)', border: '1px solid rgba(236,164,0,0.3)' }}>
            <AlertTriangle size={13} />
            <span>El costo de la fragmentación tecnológica</span>
          </div>
          <motion.h2
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(30px, 3.5vw, 44px)', color: 'var(--cr-white)', lineHeight: 1.2, letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            La tecnología no se puede construir por pedazos desconectados
          </motion.h2>
          <motion.p
            className="mt-4 text-base sm:text-lg"
            style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.2 }}
          >
            La mayoría de iniciativas fracasan no por falta de ideas, sino por la brecha insalvable entre quienes escriben el código de la aplicación y quienes diseñan la arquitectura y la infraestructura que la sostiene.
          </motion.p>
        </div>

        {/* 4 Pain Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {challenges.map((c, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="relative rounded-2xl p-7 flex flex-col justify-between overflow-hidden group"
              style={{
                background: 'rgba(255,255,255,0.035)',
                border: '1px solid rgba(255,255,255,0.08)',
                transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
              }}
              whileHover={{
                y: -3,
                borderColor: 'rgba(69,132,171,0.4)',
                boxShadow: '0 12px 32px rgba(0,0,0,0.25)',
              }}
            >
              {/* Number watermark */}
              <span
                className="absolute top-4 right-6 select-none pointer-events-none"
                style={{ fontFamily: 'Syne, sans-serif', fontSize: 56, fontWeight: 800, color: 'rgba(255,255,255,0.04)', lineHeight: 1 }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="px-2.5 py-0.5 rounded text-[11px] font-semibold"
                    style={{ background: 'rgba(69,132,171,0.15)', color: 'var(--cr-accent)', border: '1px solid rgba(69,132,171,0.25)' }}
                  >
                    {c.tag}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {c.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.65 }}>
                  {c.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* The CReality Unified Solution Banner */}
        <motion.div
          className="rounded-2xl p-8 sm:p-10 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(69,132,171,0.18) 0%, rgba(10,45,94,0.4) 100%)',
            border: '1px solid rgba(69,132,171,0.3)',
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--cr-accent)' }}>
                Nuestra propuesta de valor
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                El modelo &ldquo;Todo Integrado&rdquo;: Un solo estándar de ingeniería
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, lineHeight: 1.7 }}>
                En CReality no existen fronteras entre quien diseña la arquitectura, quien escribe el software y quien despliega la infraestructura cloud. Cada solución nace con bases sólidas de resiliencia, rendimiento y costos controlados desde la primera línea de código.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <a
                href="#servicios"
                className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-center"
                style={{ background: 'var(--grad-cta)', color: '#001d4a' }}
              >
                Ver nuestras soluciones <ArrowRight size={15} />
              </a>
              <div className="flex items-center gap-2 text-xs text-white/70 px-2">
                <CheckCircle2 size={14} style={{ color: 'var(--cr-accent)' }} />
                <span>Trato directo con arquitectos e ingenieros</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
