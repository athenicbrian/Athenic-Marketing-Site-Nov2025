import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Legal & Privacy',
  description: 'Athenic legal information, terms of service, privacy policy, and compliance documentation.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Legal & Privacy - Athenic',
    description: 'Athenic legal information, terms of service, and privacy policy.',
    url: 'https://www.athenic.xyz/legal',
    images: [
      {
        url: '/social.png',
        width: 1200,
        height: 630,
        alt: 'Athenic – Self-Custodied DeFi in a Roth IRA or Traditional IRA',
      },
    ],
  },
}

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

