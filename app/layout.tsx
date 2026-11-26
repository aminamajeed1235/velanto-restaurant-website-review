import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VELANTO BY RAR | Restaurant & Demonstration Menu',
  description: 'Explore the VELANTO BY RAR restaurant concept in DHA Multan. Browse an illustrative demonstration menu; dishes, prices and ordering details require restaurant confirmation.',
  generator: 'v0.app',
  openGraph: {
    title: 'VELANTO BY RAR | Burgers & Restaurant in DHA Multan',
    description: 'A restaurant website concept for VELANTO BY RAR in DHA Multan.',
    images: ['/velanto-hero.png'],
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#f1e9dc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
