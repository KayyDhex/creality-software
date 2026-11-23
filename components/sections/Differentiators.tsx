'use client'
import { motion } from 'framer-motion'
import { X, Check } from 'lucide-react'

const traditional = [
  'Desarrollo aislado sin visión de arquitectura ni preparación para alta escala.',
  'Infraestructura tratada como un parche de última hora por un proveedor externo.',
  'Facturas cloud disparadas en AWS o Azure por falta de dimensionamiento y optimización.',
  'Capas burocráticas de ejecutivos comerciales y gestores que no escriben ni entienden código.',
  'Cajas negras sin documentación técnica que generan dependencia y vendor lock-in.',
]

const crealityWay = [
  'Arquitectura de sistemas robusta y resiliente concebida desde el día cero.',
  'Desarrollo de software a medida e infraestructura cloud automatizada bajo el mismo equipo.',
  'Eficiencia y gobierno FinOps para maximizar el retorno de inversión y reducir costos de nube.',
  'Trato directo y transparente con ingenieros y arquitectos de software senior.',
  'Soberanía técnica total: código 100% propietario del cliente, documentado y con testing.',
]

export default function Differentiators() {
  return (
    <section id="diferencias" className="py-28" style={{ background: 'var(--cr-white)' }}>
      <div className="max-w-6xl mx-auto px-6">
        
        <motion.div
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-wider block mb-3" style={{ color: 'var(--cr-accent)' }}>
            Nuestra Filosofía de Ingeniería
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(30px, 3.5vw, 44px)', color: 'var(--cr-dark)', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            La diferencia entre contratar código y construir una ventaja competitiva
          </h2>
          <p className="mt-4 text-slate-600 text-base" style={{ lineHeight: 1.7 }}>
            Comparamos el enfoque fragmentado de agencias tradicionales con nuestro modelo de ingeniería integrada de alto desempeño.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl" style={{ border: '1px solid #e2e8f0' }}>
          
          {/* Left: Traditional */}
          <motion.div
            className="p-8 sm:p-10"
            style={{ background: '#fdf8f6', borderRight: '1px solid #fed7aa' }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-orange-200">
              <h3 className="text-xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#9a3412' }}>
                Modelo Tradicional
              </h3>
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-orange-100 text-orange-800">
                Fragmentado
              </span>
            </div>

            <div className="flex flex-col gap-5">
              {traditional.map((item, i) => (
                <div key={i} className="flex gap-3.5 items-start">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-red-100 text-red-600">
                    <X size={13} strokeWidth={2.5} />
                  </div>
                  <p style={{ fontSize: 14, color: '#7c2d12', lineHeight: 1.6 }}>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: CReality */}
          <motion.div
            className="p-8 sm:p-10"
            style={{ background: '#f0f7fc', borderLeft: '1px solid rgba(69,132,171,0.2)' }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-sky-200">
              <h3 className="text-xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--cr-dark)' }}>
                Modelo CReality
              </h3>
              <span className="text-xs font-semibold px-2.5 py-1 rounded text-sky-900" style={{ background: 'rgba(69,132,171,0.2)' }}>
                Todo Integrado
              </span>
            </div>

            <div className="flex flex-col gap-5">
              {crealityWay.map((item, i) => (
                <div key={i} className="flex gap-3.5 items-start">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(69,132,171,0.2)', color: 'var(--cr-accent)' }}>
                    <Check size={13} strokeWidth={2.5} />
                  </div>
                  <p style={{ fontSize: 14, color: '#0f2942', lineHeight: 1.6, fontWeight: 500 }}>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
