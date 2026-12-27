import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' })

const BASE_URL = 'https://www.crealitysoft.com'
const TITULO = 'Software a la medida para pymes | CReality Software, Facatativá'
const DESCRIPCION =
  'Desarrollo de software a la medida para pequeñas y medianas empresas. Somos de Facatativá y trabajamos en toda Colombia. Arma tu app y mira cuánto cuesta.'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: TITULO, template: '%s | CReality Software' },
  description: DESCRIPCION,
  authors: [{ name: 'CReality Software', url: BASE_URL }],
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'CReality Software',
    title: 'Tu app empieza esta misma tarde',
    description: DESCRIPCION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tu app empieza esta misma tarde. CReality Software' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
}

export const viewport: Viewport = { themeColor: '#63b2e2' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${BASE_URL}/#negocio`,
      name: 'CReality Software',
      alternateName: 'CRealitySoft',
      url: BASE_URL,
      logo: `${BASE_URL}/apple-icon.png`,
      image: `${BASE_URL}/og-image.png`,
      description: DESCRIPCION,
      telephone: '+57 313 8014146',
      priceRange: 'Desde $900.000 COP',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Facatativá',
        addressRegion: 'Cundinamarca',
        addressCountry: 'CO',
      },
      areaServed: [
        { '@type': 'City', name: 'Facatativá' },
        { '@type': 'AdministrativeArea', name: 'Cundinamarca' },
        { '@type': 'Country', name: 'Colombia' },
      ],
      knowsAbout: ['Desarrollo de software a la medida', 'Desarrollo de apps a la medida', 'Apps para restaurantes', 'Apps para pequeñas empresas'],
      sameAs: ['https://www.instagram.com/creality.sof/', 'https://www.linkedin.com/company/creality-software/'],
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#sitio`,
      name: 'CReality Software',
      alternateName: ['CRealitySoft', 'crealitysoft.com'],
      url: BASE_URL,
      inLanguage: 'es-CO',
      publisher: { '@id': `${BASE_URL}/#negocio` },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  )
}
