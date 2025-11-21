import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Athenic, a self-directed Roth IRA and Traditional IRA platform for DeFi users who want tax-advantaged retirement accounts with full wallet control.',
  openGraph: {
    title: 'About Athenic',
    description: 'Learn about Athenic, a self-directed Roth IRA and Traditional IRA platform for DeFi users who want tax-advantaged retirement accounts with full wallet control.',
    url: 'https://www.athenic.xyz/about',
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

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

