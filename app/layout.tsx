import type { Metadata } from 'next'
import { Syne, Inter } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/layout/CustomCursor'
import ScrollProgress from '@/components/layout/ScrollProgress'

const syne = Syne({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-syne', display: 'swap' })
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' })

const BASE_URL = 'https://www.crealitysoft.com'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'CReality Software — Desarrollo de Software a Medida, Arquitectura & Cloud',
    template: '%s — CReality Software',
  },
  description: 'Soluciones de software a medida con todo integrado. Expertos en desarrollo de software, arquitectura de sistemas de alta escala e infraestructura cloud (AWS, GCP, Azure) para empresas en Colombia y el mundo.',
  keywords: [
    'desarrollo de software a medida',
    'soluciones de software integradas',
    'arquitectura de software',
    'infraestructura cloud Colombia',
    'desarrollo de software Colombia',
    'DevOps y SRE',
    'AWS Colombia',
    'Google Cloud',
    'Azure',
    'aplicaciones web y móviles',
    'crealitysoft',
    'CReality Software',
  ],
  authors: [{ name: 'CReality Software', url: BASE_URL }],
  creator: 'CReality Software',
  publisher: 'CReality Software',
  alternates: { canonical: BASE_URL },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: BASE_URL,
    siteName: 'CReality Software',
    title: 'CReality Software — Soluciones de software a medida con todo integrado',
    description: 'Expertos en desarrollo de software a medida, arquitectura de sistemas resilientes e infraestructura cloud bajo un solo equipo senior.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'CReality Software' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CReality Software — Desarrollo, Infraestructura y Arquitectura',
    description: 'Soluciones de software a medida con todo integrado para empresas que necesitan escalar sin fricción.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CReality Software',
  url: 'https://www.crealitysoft.com',
  logo: 'https://www.crealitysoft.com/logos/Logo%20corto%20default.png',
  description: 'Soluciones de software a medida con todo integrado: desarrollo, arquitectura e infraestructura cloud.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bogotá',
    addressCountry: 'CO',
  },
  sameAs: [
    'https://www.instagram.com/creality.sof/',
    'https://www.linkedin.com/company/creality-software/',
  ],
  knowsAbout: [
    'Desarrollo de software a medida',
    'Arquitectura de software y sistemas',
    'Infraestructura cloud y DevOps',
    'AWS',
    'Google Cloud Platform',
    'Microsoft Azure',
    'Microservicios y arquitecturas orientadas a eventos',
    'Aplicaciones web y móviles',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${syne.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <CustomCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  )
}
