'use client'
import { motion } from 'framer-motion'
import { Compass, Code2, CloudCheck, LineChart } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Compass,
    title: 'Discovery & Blueprint de Arquitectura',
    desc: 'Auditamos requerimientos de negocio, modelamos el dominio y diseñamos la arquitectura de software y nube antes de codificar.',
    details: 'Definición de stack, modelado de datos y blueprint técnico.',
  },
  {
    num: '02',
    icon: Code2,
    title: 'Desarrollo de Software en Sprints Ágiles',
    desc: 'Construcción iterativa con clean architecture, tipado estricto, pruebas automatizadas y demos funcionales cada dos semanas.',
    details: 'Código modular, APIs documentadas y entregas continuas.',
  },
  {
    num: '03',
    icon: CloudCheck,
    title: 'Automatización Cloud & Pruebas IaC',
    desc: 'Aprovisionamos la infraestructura en AWS/GCP/Azure como código con Terraform, pipelines CI/CD y hardening de seguridad.',
    details: 'Multi-AZ, contenedores orquestados y entornos reproducibles.',
  },
  {
    num: '04',
    icon: LineChart,
    title: 'Despliegue Cero Downtime & Escala',
    desc: 'Puesta en producción controlada, telemetría y monitoreo 24/7 de latencia y errores, con optimización continua de rendimiento.',
    details: 'Observabilidad total, SLA garantizado y soporte evolutivo.',
  },
]

export default function Process() {
  return (
    <section id="proceso" aria-label="Metodología y Proceso" className="py-28" style={{ background: 'var(--cr-gray)' }}>
      <div className="max-w-6xl mx-auto px-6">
        
        <motion.div
          className="max-w-3xl mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-wider block mb-3" style={{ color: 'var(--cr-accent)' }}>
            Metodología de Entrega End-to-End
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(32px, 3.8vw, 44px)', color: 'var(--cr-dark)', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            Cómo transformamos retos complejos en software en producción
          </h2>
          <p className="mt-4 text-slate-600 text-base" style={{ lineHeight: 1.7 }}>
            Un marco de trabajo probado, transparente y enfocado en resultados comerciales, inspirado en las mejores prácticas de ingeniería global.
          </p>
        </motion.div>

        {/* Steps + connector */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px" style={{ background: 'rgba(69,132,171,0.2)' }}>
            <motion.div
              className="h-full origin-left"
              style={{ background: 'var(--cr-accent)' }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={i}
                  className="flex flex-col items-center text-center bg-white p-7 rounded-2xl relative shadow-sm border border-slate-200/60 transition-all hover:shadow-md hover:-translate-y-1"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
                    style={{ background: 'rgba(69,132,171,0.08)', border: '1px solid rgba(69,132,171,0.2)', boxShadow: '0 4px 16px rgba(0,29,74,0.04)' }}>
                    <Icon size={28} style={{ color: 'var(--cr-accent)' }} />
                  </div>
                  
                  <span className="text-xs font-bold tracking-widest uppercase mb-1 text-[var(--cr-accent)]">
                    Fase {s.num}
                  </span>
                  
                  <h3 className="mb-2 font-bold text-base" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--cr-dark)' }}>
                    {s.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                    {s.desc}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-100 w-full text-[11px] font-medium text-slate-600 bg-slate-50/80 py-1.5 px-2 rounded-lg">
                    {s.details}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
