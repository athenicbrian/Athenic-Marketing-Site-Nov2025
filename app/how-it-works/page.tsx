'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import Timeline from '@/components/Timeline'

const steps = [
  {
    number: '01',
    title: 'Open an Athenic Self-Directed IRA',
    description: 'We help you open a self-directed Roth IRA or Traditional IRA.',
  },
  {
    number: '02',
    title: 'Create Your Dedicated DeFi Wallet',
    description: 'You create a brand-new wallet only for IRA activity. You keep full key control; Athenic never has access to your private keys or seed phrase.',
  },
  {
    number: '03',
    title: 'Fund the Account',
    description: 'Move funds from an existing IRA or bank into the Athenic IRA structure via rollover or new contributions.',
  },
  {
    number: '04',
    title: 'Use DeFi as Usual',
    description: 'Trade, LP, and stake through your dedicated IRA wallet. Eligible gains stay inside the tax-advantaged IRA wrapper.',
  },
]

const whyItWorks = [
  'A regulated IRA custodian holds the IRA on paper.',
  'Your dedicated wallet address is linked to that IRA, not to you personally.',
  'You hold the keys; Athenic never has access to your private keys or seed phrase.',
  'Keeping a separate wallet for IRA activity helps maintain clean separation from personal funds and supports compliance and reporting.',
  'On-chain activity from that wallet is treated as IRA activity, and eligible gains stay inside the tax-advantaged account.',
]

const whatYouCanDo = [
  'Trade tokens on supported DeFi protocols',
  'Provide liquidity on DEXes',
  'Stake (including liquid staking, where allowed by the custodian)',
  'Use lending protocols that fit within IRA rules',
  'Diversify across supported chains (depending on your plan)',
]

const whatYouCantDo = [
  'Use your IRA wallet for personal spending or payments',
  'Mix personal and IRA funds in the same wallet',
  'Buy assets primarily for personal use or enjoyment (for example, personal NFTs)',
  'Use your IRA to invest in your own startup or a company where you or close family have a significant or controlling interest',
  'Borrow from your IRA or use it as collateral for personal loans',
  'Send funds from the IRA wallet to yourself or related parties for personal benefit',
]

const blockchains = [
  { name: 'Ethereum', logo: '/logos/eth.png' },
  { name: 'Solana', logo: '/logos/sol.png' },
  { name: 'Polygon', logo: '/logos/pol.png' },
  { name: 'Avalanche', logo: '/logos/ava.png' },
  { name: 'Base', logo: '/logos/bas.png' },
]

export default function HowItWorksPage() {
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
              How Athenic Works
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              Four steps to put your self-custodied DeFi inside a Roth or Traditional IRA — without giving up your wallet or keys.
            </p>
            <p className="text-base text-gray-400 mb-8 max-w-xl mx-auto">
              Built for DeFi users who already know how to use wallets and on-chain protocols.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/get-started"
                className="rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70"
              >
                Get Early Access
              </Link>
              <Link
                href="/pricing"
                className="rounded-md border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-all"
              >
                See Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Step-by-Step Timeline */}
      <section className="relative py-12 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Timeline steps={steps} id="how-it-works-timeline" />
        </div>
      </section>

      {/* Remember: This Is Still a Retirement Account */}
      <section className="relative py-12 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Remember: This Is Still a Retirement Account
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg max-w-2xl mx-auto">
              An Athenic account is a tax-advantaged retirement IRA, not a checking account. Withdrawals before retirement age (generally 59½) may be subject to taxes and IRS penalties, depending on your situation. You should only use funds you're comfortable locking up in a long-term retirement vehicle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Your Wallet and IRA Work Together */}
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
              Why Your Wallet and IRA Work Together
            </h2>
          </motion.div>
          <div className="max-w-3xl mx-auto">
            <ul className="space-y-4">
              {whyItWorks.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
                >
                  <svg
                    className="w-6 h-6 text-primary-400 mr-4 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-300 leading-relaxed">{item}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What You Can Do / What You Can't Do */}
      <section className="relative py-12 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* What You Can Do */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
            >
              <h3 className="text-2xl font-bold mb-6 text-white">What You Can Do Inside Your Athenic IRA</h3>
              <ul className="space-y-3 mb-6">
                {whatYouCanDo.map((item, index) => (
                  <li key={index} className="flex items-start text-gray-300">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-400 italic">
                Exact availability may depend on custodian rules and evolving regulations.
              </p>
            </motion.div>

            {/* What You Can't Do */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
            >
              <h3 className="text-2xl font-bold mb-6 text-white">What You Can't Do</h3>
              <ul className="space-y-3">
                {whatYouCantDo.map((item, index) => (
                  <li key={index} className="flex items-start text-gray-300">
                    <svg
                      className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Supported Blockchains */}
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
              Supported Blockchains
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {blockchains.map((blockchain, index) => (
              <motion.div
                key={blockchain.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200 group hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/10 text-center"
              >
                <Image
                  src={blockchain.logo}
                  alt={blockchain.name}
                  width={40}
                  height={40}
                  className="mx-auto mb-3 rounded-full grayscale opacity-80"
                />
                <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {blockchain.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custody Snapshot + Disclaimer + CTA */}
      <section className="relative py-12 md:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          {/* Custody Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-white text-center">Who Holds What?</h3>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
                <svg
                  className="w-6 h-6 text-primary-400 mr-4 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">The custodian holds the IRA as required by law.</p>
              </li>
              <li className="flex items-start p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
                <svg
                  className="w-6 h-6 text-primary-400 mr-4 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">You hold and control the wallet used for IRA activity.</p>
              </li>
              <li className="flex items-start p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
                <svg
                  className="w-6 h-6 text-primary-400 mr-4 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">Athenic provides the technology and workflows; we do not take custody of your crypto.</p>
              </li>
            </ul>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-12 p-6 rounded-xl bg-white/5 border border-white/10"
          >
            <p className="text-sm text-gray-400 leading-relaxed text-center">
              <strong className="text-gray-300">Disclaimer:</strong> Athenic does not provide investment, tax, or legal advice. Nothing on this page is a recommendation to buy, sell, or use any specific asset or strategy. IRA rules are complex and may change; you should consult your own tax, legal, and investment professionals about your specific situation. Cryptocurrency investing involves risk, including the risk of loss of principal.
            </p>
          </motion.div>

          {/* Closing CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent max-w-2xl mx-auto">
              Ready to Put Your DeFi Strategy Inside an IRA?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/get-started"
                className="rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70"
              >
                Get Early Access
              </Link>
              <Link
                href="/pricing"
                className="rounded-md border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-all"
              >
                See Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
