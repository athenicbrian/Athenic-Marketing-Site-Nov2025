'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Tooltip from '@/components/ui/Tooltip'

type Feature = string | { text: string; details: string }

const pricingTiers: Array<{
  name: string
  subtitle: string
  setupFee: string
  monthlyFee: string
  priceNote: string
  features: Feature[]
  ctaText: string
  popular: boolean
}> = [
  {
    name: 'Core',
    subtitle: 'For DeFi users on a single primary chain.',
    setupFee: '$349',
    monthlyFee: '$19',
    priceNote: 'Flat pricing. No assets-under-management fees.',
    features: [
      'Self-directed Roth or Traditional IRA',
      'IRA setup and annual administration',
      {
        text: 'Includes 1 on-chain IRA address',
        details: 'This means one wallet address on one supported chain (Ethereum, Solana, Base, Avalanche, or Polygon). All DeFi activity must occur through this single address.',
      },
      {
        text: 'Works with any one supported chain',
        details: 'You choose one chain for your IRA-linked on-chain address. Core is designed for a single long-term primary chain—if you want multiple chains or addresses, choose Pro.',
      },
      '1 rollover included',
      'Additional rollovers: $99 each',
      'Contribution support for new deposits',
      'Standard custodian reporting (1099-R, 5498)',
      'Standard email support',
    ],
    ctaText: 'Choose Core',
    popular: false,
  },
  {
    name: 'Pro',
    subtitle: 'For multi-chain users and larger balances.',
    setupFee: '$699',
    monthlyFee: '$49',
    priceNote: 'Built for active, multi-chain DeFi strategies.',
    features: [
      'Everything in Core',
      {
        text: 'Up to 3 on-chain IRA addresses',
        details: 'This means you can have multiple wallet addresses under your single IRA—useful for separating strategies, wallets, or chains.',
      },
      {
        text: 'Use all supported chains',
        details: 'Your Pro IRA can hold addresses on any supported chain simultaneously.',
      },
      {
        text: 'Extra addresses available',
        details: 'Pro includes 3 addresses. Additional on-chain IRA addresses can be purchased if needed.',
      },
      'Unlimited rollovers included',
      'Priority rollover processing',
      'Priority onboarding (faster batches)',
      'Priority support',
      'Faster on-ramp / banking coordination',
      'Year-end document check',
      'Account paperwork updates included',
    ],
    ctaText: 'Choose Pro',
    popular: true,
  },
]

const includedFeatures = [
  'Regulated IRA custodian for the underlying retirement accounts',
  'IRA architecture built for on-chain activity',
  'Self-custody–friendly workflows (you keep control of your wallet and keys)',
  'Compliance-supporting reporting and tax documents',
]

const pricingFAQs = [
  {
    question: 'Do you charge based on assets under management?',
    answer: 'No. Athenic uses flat setup and monthly fees. We don\'t charge a percentage of your assets or take a cut of your trades. Your IRA custodian may have separate standard fees, which are disclosed during onboarding.',
  },
  {
    question: 'How do rollovers work and what do they cost?',
    answer: 'Core includes one rollover, with additional rollovers at $99 each. Pro includes unlimited rollovers and priority processing. We coordinate with your custodian or prior provider to move funds into your Athenic IRA.',
  },
  {
    question: 'Can I switch plans later?',
    answer: 'Yes. You can upgrade from Core to Pro if your strategy or chain usage expands. Some changes may require additional paperwork or coordination, which is included with Pro.',
  },
  {
    question: 'Is there a long-term contract?',
    answer: 'No. You can cancel Athenic\'s platform fee at any time. Your IRA and assets remain with the custodian, subject to their terms and any ongoing custodian fees.',
  },
  {
    question: 'What chains can I use on each plan?',
    answer: 'Core supports one primary chain of your choice (Ethereum, Solana, Base, Avalanche, or Polygon). Pro supports all currently supported chains at once and is designed for multi-chain strategies and multiple addresses.',
  },
]

export default function PricingPage() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-12 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-primary-100 to-accent-100 bg-clip-text text-transparent max-w-3xl mx-auto">
              Simple, Transparent Pricing for DeFi IRAs
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              Two plans for self-custodied DeFi users: one for a single primary chain, one for multi-chain power users.
            </p>
            <p className="text-base text-gray-400 mb-8 max-w-xl mx-auto">
              No AUM fees. No trading restrictions. Built for DeFi-native investors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/get-started"
                className="rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70"
              >
                Get Early Access
              </Link>
              <Link
                href="/contact"
                className="rounded-md border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-all"
              >
                Talk to Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Tier Cards */}
      <section className="relative py-12 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border ${
                  tier.popular ? 'border-primary-500/50' : 'border-white/10'
                } hover:border-primary-500/50 transition-all duration-200 group hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/10`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-primary-600 to-accent-600 px-4 py-1 text-sm font-semibold text-white">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h2 className="text-3xl font-bold mb-2 text-white group-hover:text-primary-300 transition-colors">
                    {tier.name}
                  </h2>
                  <p className="text-gray-400 text-sm mb-6">{tier.subtitle}</p>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-white">{tier.monthlyFee}</span>
                    <span className="text-gray-400 ml-2">/ month</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-lg text-gray-300">{tier.setupFee}</span>
                    <span className="text-gray-400 ml-2">setup</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">{tier.priceNote}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => {
                    const featureKey = typeof feature === 'string' ? feature : feature.text
                    return (
                      <li key={featureKey} className="flex items-start text-sm text-gray-300">
                        <svg
                          className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="flex-1">
                          {typeof feature === 'string' ? (
                            feature
                          ) : (
                            <Tooltip text={feature.text} details={feature.details} />
                          )}
                        </span>
                      </li>
                    )
                  })}
                </ul>
                <Link
                  href="/get-started"
                  className={`block w-full text-center rounded-md px-6 py-3 font-semibold transition-all duration-200 ${
                    tier.popular
                      ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:from-primary-500 hover:to-accent-500 transform hover:scale-105 shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70'
                      : 'border-2 border-white/20 text-white hover:border-white/40 hover:bg-white/5'
                  }`}
                >
                  {tier.ctaText}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="relative py-12 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              What Every Plan Includes
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {includedFeatures.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
              >
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-400 mr-4 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-300 leading-relaxed">{feature}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fine Print Section */}
      <section className="relative py-12 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">A Quick Note on Fees</h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Athenic charges a flat setup fee and monthly administration fee. We do not charge based on assets under
                management and we do not take a cut of your trades.
              </p>
              <p>
                Your IRA custodian or banking partners may have their own standard fees, which are disclosed during
                onboarding. On-chain gas fees are always your responsibility.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing FAQ Section */}
      <section className="relative py-12 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Pricing Questions, Answered
            </h2>
          </motion.div>
          <div className="space-y-4">
            {pricingFAQs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-semibold text-white pr-8">{faq.question}</span>
                  <motion.svg
                    animate={{ rotate: openFAQIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-5 h-5 text-gray-400 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {openFAQIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-4 text-gray-300 leading-relaxed border-t border-white/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="relative py-12 md:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent max-w-2xl mx-auto">
              Not Sure Which Plan Is Right for You?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              If you already use self-custodied DeFi, we can help you decide the best way to wrap your strategy in a
              tax-advantaged Roth or Traditional IRA.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/get-started"
                className="rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70"
              >
                Get Early Access
              </Link>
              <Link
                href="/contact"
                className="rounded-md border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-all"
              >
                Talk to the Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
