'use client'

const techs = [
  { name: 'AWS', role: 'Cloud Partner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
  { name: 'Google Cloud', role: 'Cloud Platform', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
  { name: 'Azure', role: 'Cloud Platform', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
  { name: 'Terraform', role: 'Infra as Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg' },
  { name: 'Kubernetes', role: 'Orchestration', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
  { name: 'Docker', role: 'Containers', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Next.js', role: 'Web Platform', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'TypeScript', role: 'Core Language', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'React', role: 'Frontend Core', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js', role: 'Backend Runtime', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Python', role: 'Data & Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'PostgreSQL', role: 'Enterprise SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Redis', role: 'Distributed Cache', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
  { name: 'Swift', role: 'Native iOS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg' },
  { name: 'GitHub Actions', role: 'CI/CD Automation', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
]

const Item = ({ t }: { t: typeof techs[0] }) => (
  <div className="flex items-center gap-3 px-6 py-2 mx-2 rounded-xl group cursor-default transition-all duration-200"
    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
    <img
      src={t.icon}
      alt={t.name}
      width={28}
      height={28}
      className="object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
    />
    <div className="flex flex-col">
      <span className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors">
        {t.name}
      </span>
      <span className="text-[10px] text-white/40 group-hover:text-white/60 transition-colors">
        {t.role}
      </span>
    </div>
  </div>
)

export default function TechMarquee() {
  const doubled = [...techs, ...techs]

  return (
    <section className="py-12 overflow-hidden relative" style={{ background: 'var(--cr-deepnavy)', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-6xl mx-auto px-6 mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--cr-accent)' }}>
          Ecosistema Tecnológico de Clase Mundial
        </p>
        <p className="text-sm mt-1 text-white/60">
          Arquitectura, desarrollo e infraestructura desplegados con estándares globales de ingeniería
        </p>
      </div>

      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { animation: marquee 32s linear infinite; }
        .marquee-track:hover { animation-play-state: paused; }
      `}</style>
      
      <div className="relative flex">
        {/* Gradient edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--cr-deepnavy), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--cr-deepnavy), transparent)' }} />

        <div className="marquee-track flex items-center">
          {doubled.map((t, i) => <Item key={i} t={t} />)}
        </div>
      </div>
    </section>
  )
}
