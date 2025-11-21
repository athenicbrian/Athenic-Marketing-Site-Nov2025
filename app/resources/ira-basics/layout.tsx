import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'IRA Basics',
  description: 'Learn the fundamentals of Individual Retirement Accounts (IRAs), including Roth IRAs, Traditional IRAs, and self-directed IRAs for crypto and DeFi investing.',
  openGraph: {
    title: 'IRA Basics - Athenic',
    description: 'Learn the fundamentals of IRAs, Roth IRAs, Traditional IRAs, and self-directed IRAs.',
    url: 'https://www.athenic.xyz/resources/ira-basics',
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

export default function IRABasicsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

