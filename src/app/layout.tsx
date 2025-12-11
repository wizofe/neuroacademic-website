import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ioannis.dev'),
  title: 'Ioannis Valasakis | Research Software Engineer & Neuroscience PhD',
  description: 'Personal academic website of Ioannis Valasakis - Research Software Engineer, PhD candidate in computational neuroscience at King\'s College London, specializing in deep learning for autism spectrum disorder prediction from neonatal brain connectivity.',
  keywords: [
    'Ioannis Valasakis',
    'Research Software Engineer',
    'PhD Neuroscience',
    'Deep Learning',
    'Autism Spectrum Disorder',
    'fMRI',
    'Brain Connectivity',
    'King\'s College London',
    'Explainable AI',
    'Medical Imaging',
    'Computational Neuroscience',
  ],
  authors: [{ name: 'Ioannis Valasakis' }],
  creator: 'Ioannis Valasakis',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://ioannis.dev',
    siteName: 'Ioannis Valasakis',
    title: 'Ioannis Valasakis | Research Software Engineer & Neuroscience PhD',
    description: 'Research Software Engineer and PhD candidate specializing in deep learning for neuroscience, with expertise in explainable AI and autism research.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ioannis Valasakis - Research Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ioannis Valasakis | Research Software Engineer',
    description: 'PhD candidate in computational neuroscience, specializing in deep learning for autism research.',
    creator: '@wizofe',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
