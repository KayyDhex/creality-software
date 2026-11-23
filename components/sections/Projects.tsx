'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

type Project = {
  id: string
  number: string
  name: string
  tagline: string
  description: string
  tags: string[]
  stack: string[]
  status: string
  image: string
  imageType: 'desktop' | 'mobile'
  dark?: boolean
}

const projects: Project[] = [
  {
    id: 'dreamsport',
    number: '01',
    name: 'Dreamsport',
    tagline: 'Plataforma Web Transaccional · Arquitectura Cloud · Expansión Internacional',
    description: 'Dream Sport’s necesitaba digitalizar integralmente su operación para soportar su expansión de Colombia a Europa. Sus procesos de inscripción y seguimiento dependían de hojas de cálculo y flujos manuales propensos a errores.\n\nDiseñamos una arquitectura web desacoplada y construimos una plataforma integral con backoffice administrativo: gestión de usuarios con control de acceso granular, inscripciones masivas concurrentes, analítica de deportistas y automatización cloud de comunicaciones.',
    tags: ['Desarrollo a Medida', 'Arquitectura Cloud', 'Colombia → Europa'],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Cloud Architecture'],
    status: '',
    image: '/projects/dreamsports/Mockup_03.png',
    imageType: 'desktop',
    dark: false,
  },
  {
    id: 'tracktech',
    number: '02',
    name: 'Tracktech',
    tagline: 'App Móvil iOS Nativa · Telemetría IoT en Tiempo Real · Logística',
    description: 'La compañía requería visibilidad y trazabilidad en tiempo real sobre su flota de vehículos de carga pesada, superando reportes manuales y llamadas telefónicas diferidas.\n\nDiseñamos y desarrollamos una app móvil nativa en Swift acoplada a una arquitectura cloud de ingestión de eventos de geolocalización. El sistema provee telemetría 24/7, trazado de rutas en vivo y gestión de conductores con alta disponibilidad y tolerancia a fallos.',
    tags: ['App Móvil Nativa', 'IoT & Telemetría', 'Cloud en Tiempo Real'],
    stack: ['Swift iOS', 'APIs en Tiempo Real', 'Event Streaming', 'Cloud Infrastructure'],
    status: '',
    image: '/projects/tracktech/Mockup.png',
    imageType: 'mobile',
    dark: true,
  },
]

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const isDark = project.dark

  return (
    <motion.div
      className="rounded-2xl overflow-hidden flex flex-col h-full shadow-sm hover:shadow-lg transition-all duration-300"
      style={{
        background: isDark ? 'var(--cr-dark)' : '#fff',
        border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e8ecf0',
        minHeight: featured ? 480 : 420,
      }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
    >
      {/* Image Container */}
      <div
        className="relative flex items-center justify-center flex-1 p-6"
        style={{ background: isDark ? 'rgba(0,0,0,0.2)' : '#f8f9fb', minHeight: 0 }}
      >
        <span style={{
          position: 'absolute',
          top: 12, left: 20,
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: featured ? 110 : 84, lineHeight: 1,
          color: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,29,74,0.05)',
          userSelect: 'none', pointerEvents: 'none',
        }}>
          {project.number}
        </span>
        <Image
          src={project.image}
          alt={project.name}
          width={project.imageType === 'mobile' ? 180 : 480}
          height={project.imageType === 'mobile' ? 320 : 280}
          className="object-contain relative z-10 transition-transform duration-300 hover:scale-105"
          style={{
            maxHeight: project.imageType === 'mobile' ? (featured ? 280 : 240) : (featured ? 260 : 220),
            filter: isDark
              ? 'drop-shadow(0 24px 48px rgba(0,0,0,0.5))'
              : 'drop-shadow(0 16px 40px rgba(0,0,0,0.12))',
          }}
        />
      </div>

      {/* Text Container */}
      <div
        className="p-7 sm:p-8"
        style={{ borderTop: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid #e8ecf0' }}
      >
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(t => (
            <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{
                background: isDark ? 'rgba(69,132,171,0.15)' : 'rgba(69,132,171,0.08)',
                color: 'var(--cr-accent)',
                border: isDark ? '1px solid rgba(69,132,171,0.25)' : '1px solid rgba(69,132,171,0.2)',
              }}>
              {t}
            </span>
          ))}
        </div>
        
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: featured ? 24 : 20, color: isDark ? '#fff' : 'var(--cr-dark)', marginBottom: 4 }}>
          {project.name}
        </h3>
        <p className="mb-4 text-xs font-bold uppercase tracking-wider" style={{ color: isDark ? 'rgba(255,255,255,0.45)' : '#64748b' }}>
          {project.tagline}
        </p>
        <div style={{ fontSize: 13.5, color: isDark ? 'rgba(255,255,255,0.65)' : '#475569', lineHeight: 1.75 }}>
          {project.description.split('\n\n').map((para, i, arr) => (
            <p key={i} style={{ marginBottom: i < arr.length - 1 ? 12 : 0 }}>{para}</p>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [featured, ...rest] = projects

  return (
    <section id="proyectos" aria-label="Casos de Éxito" className="py-28" style={{ background: 'var(--cr-gray)' }}>
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          className="max-w-3xl mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-wider block mb-3" style={{ color: 'var(--cr-accent)' }}>
            Casos de Éxito & Resultados
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(32px, 3.8vw, 44px)', color: 'var(--cr-dark)', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            Plataformas reales que operan a escala
          </h2>
          <p className="mt-4 text-slate-600 text-base" style={{ lineHeight: 1.7 }}>
            Conoce cómo combinamos ingeniería de software, arquitectura moderna y cloud computing para resolver retos críticos de negocio.
          </p>
        </motion.div>

        {/* Featured + rest grid */}
        <div className="grid lg:grid-cols-5 gap-6 mb-8">
          <div className="lg:col-span-3">
            <ProjectCard project={featured} featured />
          </div>
          {rest.length > 0 && (
            <div className="lg:col-span-2 flex flex-col gap-6">
              {rest.map(p => (
                <div key={p.id} className="flex-1">
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <p style={{ color: '#64748b', fontSize: 15, marginBottom: 16 }}>¿Listo para construir o escalar tu solución?</p>
          <a href="#contacto" className="btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold"
            style={{ background: 'var(--grad-cta)', color: '#001d4a' }}>
            Hablemos de tu proyecto →
          </a>
        </motion.div>

      </div>
    </section>
  )
}
