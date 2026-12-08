import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { StoreProvider } from '@/components/store-provider'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'The Cut Price — Fashion, Home & Everyday Finds',
  description: 'Explore The Cut Price departments for men, women, kids, newborn, home essentials, beauty, electronics, stationery and more.',
  generator: 'v0.app',
  openGraph: {
    title: 'The Cut Price — Fashion, Home & Everyday Finds',
    description: 'Shop across The Cut Price departments: men, women, kids, newborn, home essentials, beauty, electronics, stationery and more.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f3ef',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}>
        <StoreProvider>{children}</StoreProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
