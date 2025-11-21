import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How It Works',
  description: 'Learn how Athenic helps you set up a self-directed IRA with self-custody. Keep control of your wallet while gaining tax advantages for your DeFi investments.',
  openGraph: {
    title: 'How Athenic Works',
    description: 'Learn how to set up a self-directed IRA with self-custody for your DeFi investments.',
    url: 'https://www.athenic.xyz/how-it-works',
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

export default function HowItWorksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

