import { MetadataRoute } from 'next'
import { PAGINAS } from '@/lib/paginas'
import { getAllPosts } from '@/lib/posts'

const BASE_URL = 'https://www.crealitysoft.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()

  const blogRoutes = posts.map(post => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.published_at ? new Date(post.published_at) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    { url: BASE_URL, changeFrequency: 'monthly', priority: 1 },
    ...['servicios', 'casos'].map(ruta => ({ url: `${BASE_URL}/${ruta}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...PAGINAS.map(p => ({ url: `${BASE_URL}/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    // El blog solo entra al mapa cuando tiene algo que leer.
    ...(posts.length ? [{ url: `${BASE_URL}/blog`, changeFrequency: 'weekly' as const, priority: 0.8 }] : []),
    ...blogRoutes,
  ]
}
