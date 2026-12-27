import DibujoDeArticulo from '@/components/dibujos/Articulo'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'

/** ![descripción](#nombre) pone un dibujo del sitio; cualquier otra dirección es una imagen normal. */
function Imagen({ src, alt = '' }: { src?: string | Blob; alt?: string }) {
  if (typeof src !== 'string') return null
  if (src.startsWith('#')) return <DibujoDeArticulo nombre={src.slice(1)} alt={alt} />
  return <img src={src} alt={alt} loading="lazy" />
}

export default function MDXContent({ content }: { content: string }) {
  return (
    <div className="prose-creality">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={{ img: Imagen }}>
        {content.replace(/\\n/g, '\n')}
      </ReactMarkdown>
    </div>
  )
}
