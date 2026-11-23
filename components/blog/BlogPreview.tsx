import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import TagBadge from './TagBadge'

function fmt(d: string) {
  return new Date(d).toLocaleDateString('es-CO', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default async function BlogPreview() {
  const posts = await getAllPosts()
  if (!posts.length) return null

  const latest = posts.slice(0, 3)

  return (
    <section className="py-28" style={{ background: 'var(--cr-deepnavy)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--cr-accent)' }}>
              Criterio Técnico & Publicaciones
            </span>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(28px, 3.5vw, 40px)', color: '#fff', letterSpacing: '-0.02em' }}>
              Insights de Ingeniería y Cloud
            </h2>
          </div>
          <Link href="/blog" className="text-sm font-semibold hover:underline" style={{ color: 'var(--cr-accent)', textDecoration: 'none' }}>
            Explorar todas las publicaciones →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {latest.map(post => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="blog-preview-card-link" style={{ textDecoration: 'none' }}>
              <article className="blog-preview-card group rounded-2xl p-6 flex flex-col gap-3.5 h-full transition-all duration-300 hover:-translate-y-1"
                style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }}>
                {post.tags[0] && <TagBadge tag={post.tags[0]} />}
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18, color: '#fff', lineHeight: 1.35 }}>
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="line-clamp-2 text-xs sm:text-sm" style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                    {post.excerpt}
                  </p>
                )}
                <div className="flex items-center justify-between mt-auto pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
                    {post.published_at ? fmt(post.published_at) : ''}
                  </span>
                  <span className="text-xs font-semibold transition-transform group-hover:translate-x-1" style={{ color: '#4584ab' }}>
                    Leer artículo →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
