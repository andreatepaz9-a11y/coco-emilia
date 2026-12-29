import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { Jost, Playfair_Display } from 'next/font/google'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { AvisoInstagram } from '@/components/Boutique/AvisoInstagram'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

const jost = Jost({ subsets: ['latin'], variable: '--font-jost', display: 'swap' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
  weight: ['400', '500', '600'],
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html className={cn(jost.variable, playfair.variable, GeistMono.variable)} lang="es-GT" suppressHydrationWarning>
      <head>
        <InitTheme />
        <link href="/brand/icono.png" rel="icon" type="image/png" sizes="192x192" />
        <link href="/brand/icono.png" rel="apple-touch-icon" />
      </head>
      <body suppressHydrationWarning>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header />
          {children}
          <Footer />
          <AvisoInstagram />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  title: 'Coco Emilia',
  description: 'Moda y accesorios con envíos a toda Guatemala. Haz tu pedido por Instagram o contáctanos por WhatsApp.',
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
  },
}
