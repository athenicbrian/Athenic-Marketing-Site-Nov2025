import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Common questions about Athenic, self-directed IRAs, DeFi investing, tax advantages, and how to get started with a crypto retirement account.',
  openGraph: {
    title: 'FAQ - Athenic',
    description: 'Common questions about Athenic, self-directed IRAs, DeFi investing, and tax advantages.',
    url: 'https://www.athenic.xyz/faq',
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

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

