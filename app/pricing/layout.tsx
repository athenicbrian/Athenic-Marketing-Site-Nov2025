import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, transparent pricing for self-directed IRAs. Flat fees with no assets-under-management charges. Choose the plan that fits your DeFi strategy.',
  openGraph: {
    title: 'Athenic Pricing',
    description: 'Simple, transparent pricing for self-directed IRAs. Flat fees with no assets-under-management charges.',
    url: 'https://www.athenic.xyz/pricing',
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

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

