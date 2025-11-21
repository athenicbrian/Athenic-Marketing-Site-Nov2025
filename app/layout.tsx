import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.athenic.xyz'),
  title: {
    default: 'Athenic – Self-Custodied DeFi in a Roth IRA or Traditional IRA',
    template: '%s | Athenic',
  },
  description: 'Athenic lets DeFi power users wrap their self-custodied wallet in a self-directed Roth IRA or Traditional IRA, so on-chain gains stay inside a tax-advantaged account while they keep full control.',
  keywords: ['DeFi IRA', 'Roth IRA crypto', 'self-directed IRA', 'crypto retirement', 'DeFi retirement', 'self-custody IRA', 'tax-advantaged crypto'],
  authors: [{ name: 'Athenic' }],
  creator: 'Athenic',
  publisher: 'Athenic',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.athenic.xyz',
    siteName: 'Athenic',
    title: 'Athenic – Self-Custodied DeFi in a Roth IRA or Traditional IRA',
    description: 'Athenic lets DeFi power users wrap their self-custodied wallet in a self-directed Roth IRA or Traditional IRA, so on-chain gains stay inside a tax-advantaged account while they keep full control.',
    images: [
      {
        url: '/social.png',
        width: 1200,
        height: 630,
        alt: 'Athenic – Self-Custodied DeFi in a Roth IRA or Traditional IRA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Athenic – Self-Custodied DeFi in a Roth IRA or Traditional IRA',
    description: 'Athenic lets DeFi power users wrap their self-custodied wallet in a self-directed Roth IRA or Traditional IRA, so on-chain gains stay inside a tax-advantaged account while they keep full control.',
    images: ['/social.png'],
    creator: '@AthenicFinance',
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
  verification: {},
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/logo192.png', sizes: '192x192', type: 'image/png' },
      { url: '/logo512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/logo192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <GoogleAnalytics />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

