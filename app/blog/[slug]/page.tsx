import { getPostBySlug, getAllPosts } from '@/lib/posts'
import { notFound } from 'next/navigation'
import PostHeader from '@/components/blog/PostHeader'
import { enlaceWhatsApp } from '@/lib/cotizador'
import MDXContent from '@/components/blog/MDXContent'
import s from '@/components/inicio/inicio.module.css'
import Cabecera from '@/components/layout/Cabecera'
import Pie from '@/components/layout/Pie'

export const revalidate = 3600

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: 'article', title: post.title, description: post.excerpt ?? undefined, images: [post.cover_image ?? '/og-image.png'] },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt ?? undefined,
    datePublished: post.published_at ?? undefined,
    inLanguage: 'es-CO',
    url: `https://www.crealitysoft.com/blog/${post.slug}`,
    image: post.cover_image ?? 'https://www.crealitysoft.com/og-image.png',
    author: { '@id': 'https://www.crealitysoft.com/#negocio' },
    publisher: { '@id': 'https://www.crealitysoft.com/#negocio' },
  }

  return (
    <div className={s.sitio}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Cabecera oscura />
      <main data-fondo="oscuro" style={{ background: '#001d4a', minHeight: '100vh', paddingTop: '80px' }}>
        <article style={{ maxWidth: '720px', margin: '0 auto', padding: '48px 2rem 80px' }}>
          <PostHeader post={post} />
          <MDXContent content={post.content ?? ''} />
          <aside style={{ marginTop: 56, paddingTop: 32, borderTop: '1px solid #5c7499', color: '#fff' }}>
            <p style={{ fontSize: 20, marginBottom: 20 }}>¿Miramos tu caso? Mándanos una foto de cómo lo haces hoy y te decimos qué haríamos.</p>
            <a className={s.cta} href={enlaceWhatsApp(`Hola, leí «${post.title}» y quiero que revisen cómo lo hago hoy. ¿Me ayudan?`)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
          </aside>
        </article>
      </main>
      <Pie />
    </div>
  )
}
