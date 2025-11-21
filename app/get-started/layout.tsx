import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Get Started',
  description: 'Request early access to Athenic. Start your journey to tax-advantaged DeFi investing with a self-directed Roth IRA or Traditional IRA.',
  openGraph: {
    title: 'Get Started with Athenic',
    description: 'Request early access to start your tax-advantaged DeFi investing journey.',
    url: 'https://www.athenic.xyz/get-started',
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

export default function GetStartedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

