import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/blog/PostCard'
import s from '@/components/inicio/inicio.module.css'
import Cabecera from '@/components/layout/Cabecera'
import Pie from '@/components/layout/Pie'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getAllPosts()
  return {
    title: 'Blog',
    description: 'Ideas cortas para manejar tu negocio con menos Excel y menos papel.',
    alternates: { canonical: '/blog' },
    // Una página vacía le resta al resto del sitio en los buscadores.
    robots: posts.length ? undefined : { index: false, follow: true },
  }
}

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <div className={s.sitio}>
      <Cabecera oscura />
      <main data-fondo="oscuro" style={{ background: '#001d4a', minHeight: '100vh', paddingTop: '80px' }}>
        <section style={{ padding: '64px 2rem 48px', maxWidth: '900px', margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'var(--font-archivo), sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, color: '#fff', lineHeight: 1.2, letterSpacing: '-0.025em', marginBottom: 16 }}>
            Menos Excel, más negocio
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', maxWidth: 540, lineHeight: 1.65 }}>
            Ideas cortas para manejar tu negocio con menos papel.
          </p>
        </section>

        <section style={{ padding: '0 2rem 80px', maxWidth: '900px', margin: '0 auto' }}>
          {posts.length === 0 ? (
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 17 }}>
              Todavía no hemos publicado nada. Mientras tanto, puedes armar tu app en la página de inicio.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: 16 }}>
              {posts.map(post => <PostCard key={post.id} post={post} />)}
            </div>
          )}
        </section>
      </main>
      <Pie oscuro />
    </div>
  )
}
