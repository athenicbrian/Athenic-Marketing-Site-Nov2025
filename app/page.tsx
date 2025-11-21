import Hero from '@/components/sections/Hero'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Features from '@/components/sections/Features'
import HowItWorks from '@/components/sections/HowItWorks'
import Partners from '@/components/sections/Partners'
import FAQ from '@/components/sections/FAQ'
import FinalCTA from '@/components/sections/FinalCTA'
import StructuredData from '@/components/seo/StructuredData'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Athenic',
  url: 'https://www.athenic.xyz',
  description: 'Self-custodied DeFi in a Roth IRA or Traditional IRA',
  sameAs: [
    'https://twitter.com/AthenicFinance',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Athenic',
  url: 'https://www.athenic.xyz',
  description: 'Self-custodied DeFi in a Roth IRA or Traditional IRA',
}

export default function Home() {
  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={websiteSchema} />
      <div className="min-h-screen">
        <Hero />
        <WhyChooseUs />
        <Features />
        <HowItWorks />
        <Partners />
        <FinalCTA />
        <FAQ />
      </div>
    </>
  )
}

