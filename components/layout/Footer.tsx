import Link from 'next/link'

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
  </svg>
)

export default function Footer() {
  return (
    <footer style={{ background: 'var(--cr-deepnavy)' }} className="text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-12 gap-12">
          
          {/* Brand info */}
          <div className="md:col-span-5">
            <div className="mb-4">
              <img src="/logos/Logo blanco.svg" alt="CReality Software" height={32} style={{ height: 32, width: 'auto' }} />
            </div>
            <p style={{ color: '#94a3b8', fontSize: 13.5, lineHeight: 1.7 }} className="max-w-sm">
              Soluciones de software a medida con todo integrado: Desarrollo, Infraestructura y Arquitectura. Ingeniería digital de alto desempeño para empresas que escalan.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.instagram.com/creality.sof/"
                target="_blank" rel="noopener noreferrer"
                aria-label="Instagram de CReality"
                className="p-2.5 rounded-lg transition-colors hover:text-white"
                style={{ color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.linkedin.com/company/creality-software/"
                target="_blank" rel="noopener noreferrer"
                aria-label="LinkedIn de CReality"
                className="p-2.5 rounded-lg transition-colors hover:text-white"
                style={{ color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--cr-accent)' }}>
                Soluciones
              </p>
              <div className="flex flex-col gap-2.5">
                <a href="#servicios" className="text-xs sm:text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Software a Medida</a>
                <a href="#servicios" className="text-xs sm:text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Arquitectura de Sistemas</a>
                <a href="#servicios" className="text-xs sm:text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Cloud & DevOps</a>
                <a href="#servicios" className="text-xs sm:text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Modernización Legacy</a>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--cr-accent)' }}>
                Compañía
              </p>
              <div className="flex flex-col gap-2.5">
                <a href="#desafios" className="text-xs sm:text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Por Qué Integrado</a>
                <a href="#proceso" className="text-xs sm:text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Metodología</a>
                <a href="#proyectos" className="text-xs sm:text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Casos de Éxito</a>
                <Link href="/blog" className="text-xs sm:text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Blog & Insights</Link>
              </div>
            </div>
          </div>

          {/* Contact info */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--cr-accent)' }}>
              Contacto Directo
            </p>
            <a href="mailto:contacto@creality.co" className="text-sm font-semibold hover:text-white transition-colors block" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
              contacto@creality.co
            </a>
            <p className="text-xs mt-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Bogotá, Colombia · Cobertura Internacional
            </p>
            <div className="mt-5">
              <a
                href="#contacto"
                className="btn-shimmer inline-flex items-center px-4 py-2 rounded-lg text-xs font-bold"
                style={{ background: 'var(--grad-cta)', color: '#001d4a', textDecoration: 'none' }}
              >
                Iniciar conversación →
              </a>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>
            © {new Date().getFullYear()} CReality Software. Todos los derechos reservados.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>
            Dev · Cloud · Architecture
          </p>
        </div>
      </div>
    </footer>
  )
}
