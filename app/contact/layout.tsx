import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Athenic team. Have questions about self-directed IRAs, DeFi investing, or our platform? We\'re here to help.',
  openGraph: {
    title: 'Contact Athenic',
    description: 'Get in touch with the Athenic team about self-directed IRAs and DeFi investing.',
    url: 'https://www.athenic.xyz/contact',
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

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

