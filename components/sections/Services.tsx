'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Code2, Layers, Cloud, Sparkles } from 'lucide-react'

const capabilities = [
  {
    id: 'software',
    title: 'Desarrollo de Software a Medida',
    subtitle: 'Custom Software Engineering',
    badge: 'Pilar Core',
    icon: Code2,
    desc: 'Diseñamos y programamos aplicaciones web, móviles y plataformas transaccionales adaptadas a las reglas exactas de tu negocio. Sin plantillas ni limitaciones, con código limpio y soberanía técnica total.',
    capabilities: [
      'Plataformas web empresariales y portales B2B/B2C',
      'Aplicaciones móviles nativas (iOS Swift) y multiplataforma',
      'Sistemas backoffice, paneles de control y automatización operativa',
      'APIs RESTful y GraphQL de alto rendimiento y baja latencia',
    ],
    techs: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Swift', 'PostgreSQL'],
    impact: [
      'Código 100% propietario del cliente (cero vendor lock-in)',
      'Arquitectura de componentes modular y mantenible a largo plazo',
      'Sprints quincenales con entregables funcionales en producción',
    ],
  },
  {
    id: 'arquitectura',
    title: 'Arquitectura de Software y Sistemas',
    subtitle: 'High-Scale & Resilient Architecture',
    badge: 'Pilar Core',
    icon: Layers,
    desc: 'Construimos la base estructural para que tu tecnología soporte millones de operaciones sin degradación. Diseñamos sistemas distribuidos, resilientes a fallos y preparados para el crecimiento exponencial.',
    capabilities: [
      'Diseño de microservicios y sistemas modulares desacoplados',
      'Arquitecturas orientadas a eventos (Event-Driven con Kafka / SQS)',
      'Modelado de dominios complejos (Domain-Driven Design - DDD)',
      'Estrategias de caching distribuido, particionamiento y consistencia de datos',
    ],
    techs: ['Event-Driven', 'Microservices', 'Kafka', 'Redis', 'GraphQL', 'Clean Arch', 'Zero-Trust'],
    impact: [
      'Eliminación total de puntos únicos de fallo (SPOF)',
      'Latencias mínimas bajo picos extremos de tráfico y demanda',
      'Desacoplamiento limpio que permite evolucionar módulos sin romper el todo',
    ],
  },
  {
    id: 'cloud',
    title: 'Infraestructura Cloud, DevOps & SRE',
    subtitle: 'Cloud Engineering & Operations',
    badge: 'Pilar Core',
    icon: Cloud,
    desc: 'Aprovisionamos, automatizamos y optimizamos entornos en las principales nubes públicas. Tratamos la infraestructura como software: reproducible, inmutable y auditada.',
    capabilities: [
      'Infraestructura como Código (IaC) con Terraform / OpenTofu',
      'Pipelines de CI/CD automatizados para despliegues con cero downtime',
      'Orquestación de contenedores con Docker y Kubernetes (EKS / GKE)',
      'Observabilidad integral (métricas, logs y tracing) y optimización FinOps',
    ],
    techs: ['AWS', 'Google Cloud', 'Azure', 'Terraform', 'Kubernetes', 'Docker', 'GitHub Actions'],
    impact: [
      'Despliegues automatizados y seguros en minutos, no en semanas',
      'Optimización de costos cloud (FinOps) reduciendo gastos superfluos',
      'Alta disponibilidad garantizada (Multi-AZ / Multi-Region)',
    ],
  },
  {
    id: 'integradas',
    title: 'Soluciones Integradas & Modernización',
    subtitle: 'End-to-End Strategic Delivery',
    badge: 'Todo Integrado',
    icon: Sparkles,
    desc: 'Proyectos llave en mano donde arquitectura, código y nube están perfectamente coordinados desde el primer día. Migramos y modernizamos plataformas legacy hacia ecosistemas cloud modernos.',
    capabilities: [
      'Modernización de sistemas legacy hacia arquitecturas cloud-native',
      'Desacople progresivo de monolitos rígidos sin interrumpir la operación',
      'Integración de ecosistemas heterogéneos, ERPs, CRMs y pasarelas de pago',
      'Squads técnicos dedicados con arquitectos y desarrolladores senior',
    ],
    techs: ['Cloud Migration', 'Monolith to Microservices', 'API Modernization', 'Data Pipeline'],
    impact: [
      'Un solo equipo senior responsable del éxito de punta a punta',
      'Time-to-market acelerado al eliminar fricciones entre desarrollo y DevOps',
      'Transición transparente sin caída de servicios ni pérdida de datos',
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

export default function Services() {
  const [activeTab, setActiveTab] = useState<'all' | string>('all')

  const filtered = activeTab === 'all'
    ? capabilities
    : capabilities.filter(c => c.id === activeTab)

  return (
    <section id="servicios" aria-label="Soluciones y Servicios" className="py-28" style={{ background: 'var(--cr-gray)' }}>
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div
          className="max-w-3xl mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-wider block mb-3" style={{ color: 'var(--cr-accent)' }}>
            Nuestras Capacidades Estratégicas
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(32px, 3.8vw, 46px)', color: 'var(--cr-dark)', letterSpacing: '-0.025em', lineHeight: 1.15 }}>
            Soluciones de ingeniería con todo integrado
          </h2>
          <p className="mt-4 text-base sm:text-lg" style={{ color: '#475569', lineHeight: 1.7 }}>
            No entregamos simples líneas de código ni infraestructura aislada. Diseñamos y construimos plataformas tecnológicas completas, cohesionadas y preparadas para la escala global.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#001d4a] text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Todas las capacidades ({capabilities.length})
          </button>
          {capabilities.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveTab(c.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === c.id
                  ? 'bg-[#001d4a] text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((c, i) => {
              const Icon = c.icon
              return (
                <motion.div
                  key={c.id}
                  layout
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -4, boxShadow: '0 20px 50px rgba(0,29,74,0.1)' }}
                  className="bg-white rounded-2xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 relative overflow-hidden"
                  style={{ border: '1px solid rgba(0,29,74,0.08)' }}
                >
                  {/* Top Badge & Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: 'rgba(69,132,171,0.12)', border: '1px solid rgba(69,132,171,0.2)' }}>
                        <Icon size={24} style={{ color: 'var(--cr-accent)' }} />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                        style={{ background: c.badge === 'Todo Integrado' ? 'rgba(236,164,0,0.15)' : 'rgba(0,29,74,0.06)',
                          color: c.badge === 'Todo Integrado' ? '#b45309' : 'var(--cr-dark)',
                          border: c.badge === 'Todo Integrado' ? '1px solid rgba(236,164,0,0.3)' : '1px solid rgba(0,29,74,0.1)' }}>
                        {c.badge}
                      </span>
                    </div>

                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--cr-accent)' }}>
                      {c.subtitle}
                    </p>
                    <h3 className="mb-3 text-2xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--cr-dark)' }}>
                      {c.title}
                    </h3>
                    <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                      {c.desc}
                    </p>

                    {/* What we deliver */}
                    <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-2">Alcance & Capacidades</p>
                      {c.capabilities.map((item, j) => (
                        <div key={j} className="flex items-start gap-2.5">
                          <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-emerald-600" />
                          <span className="text-xs sm:text-sm text-slate-700 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="mb-6">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-2">Ecosistema & Tecnologías</p>
                      <div className="flex flex-wrap gap-1.5">
                        {c.techs.map(t => (
                          <span key={t} className="px-2.5 py-1 rounded-md text-xs font-semibold"
                            style={{ background: 'rgba(69,132,171,0.08)', color: '#2d6b8f', border: '1px solid rgba(69,132,171,0.18)' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Impact Results & CTA */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                    <div className="space-y-1.5">
                      {c.impact.map((imp, k) => (
                        <p key={k} className="text-xs text-slate-500 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--cr-accent)] flex-shrink-0" />
                          <span>{imp}</span>
                        </p>
                      ))}
                    </div>

                    <a
                      href="#contacto"
                      className="inline-flex items-center gap-2 text-sm font-semibold group self-start mt-2"
                      style={{ color: 'var(--cr-accent)', textDecoration: 'none' }}
                    >
                      Consultar por esta solución
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}
