'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutPage() {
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
          About Athenic
        </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              A self-directed Roth IRA and Traditional IRA platform for DeFi users who already live on-chain — and want their strategy in a tax-advantaged wrapper.
            </p>
            <p className="text-base text-gray-400 mb-8 max-w-xl mx-auto">
              You keep control of your wallet and keys. We help structure the account around it so it plays by IRS rules.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Athenic Exists Section */}
      <section className="relative py-12 md:py-20 border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Why Athenic Exists
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                If you already use DeFi, you know the pain: every swap, LP position, and rebalance can turn into a taxable event. Meanwhile, traditional IRA providers don't really understand wallets, on-chain risk, or how you actually use crypto.
              </p>
              <p>
                Athenic exists to close that gap — to give DeFi-native investors a way to run their on-chain strategies inside a tax-advantaged IRA structure, without handing their keys to a third party or being forced into a custodial interface they don't want to use.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who Athenic Is For Section */}
      <section className="relative py-12 md:py-20 border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Who Athenic Is For
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Athenic is not a beginner platform. It's built for people who already know how to:
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-gray-300">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Use self-custodied wallets like MetaMask, Phantom, or hardware wallets.</span>
              </li>
              <li className="flex items-start text-gray-300">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Navigate DeFi protocols, DEXes, and yield strategies on chains like Ethereum, Solana, Base, Avalanche, and Polygon.</span>
              </li>
              <li className="flex items-start text-gray-300">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Think in terms of long-term compounding, not just short-term PnL.</span>
              </li>
            </ul>
            <p className="text-sm text-gray-400 italic">
              If you don't already use self-custody and DeFi, Athenic probably isn't the right starting point.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What We Do vs What We Don't Section */}
      <section className="relative py-12 md:py-20 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* What Athenic Does */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
            >
              <h3 className="text-2xl font-bold mb-6 text-white">What Athenic Does</h3>
              <ul className="space-y-3">
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Helps you open a self-directed Roth IRA or Traditional IRA that's structured for on-chain activity.</span>
                </li>
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Works with a regulated IRA custodian for the underlying retirement account.</span>
                </li>
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Supports a dedicated IRA-only wallet address that you create and control.</span>
                </li>
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Provides reporting and coordination so your activity can be tracked for IRA and tax purposes.</span>
                </li>
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Uses flat, transparent pricing instead of assets-under-management fees.</span>
                </li>
              </ul>
            </motion.div>

            {/* What Athenic Doesn't Do */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
            >
              <h3 className="text-2xl font-bold mb-6 text-white">What Athenic Doesn't Do</h3>
              <ul className="space-y-3">
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>We don't take custody of your crypto, private keys, or seed phrase.</span>
                </li>
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>We don't tell you what to buy or manage your portfolio for you.</span>
                </li>
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>We don't promise yields, returns, or risk-free strategies.</span>
                </li>
                <li className="flex items-start text-gray-300">
                  <svg
                    className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>We don't provide legal, tax, or investment advice — you're in control.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Where We Are Today Section */}
      <section className="relative py-12 md:py-20 border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Where We Are Today
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Athenic is live and onboarding users in batches. That lets us stay close to each cohort, keep support responsive, and make sure the product and workflows stay aligned with compliance and real user behavior.
              </p>
              <p>
                We focus on DeFi-native early adopters first — people who are already deep in the ecosystem and want to wrap part of their strategy in a Roth IRA or Traditional IRA instead of a purely taxable account.
              </p>
              <p className="text-sm text-gray-400 italic">
                As the product matures, we'll continue expanding supported chains, tooling, and integrations around the core IRA experience.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How We Think About Safety and Rules Section */}
      <section className="relative py-12 md:py-20 border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              How We Think About Safety and Rules
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Self-directed IRAs come with real responsibilities: no self-dealing, no mixing personal and IRA wallets, no using IRA assets for personal benefit, and respect for the IRS's disqualified person rules.
              </p>
              <p>
                Our job is to design the flows, structure, and reporting so that a DeFi-native user has a clear, realistic path to staying within those rules — while still using the tools and protocols they like.
              </p>
              <p className="text-sm text-gray-400 italic">
                We can't remove risk from crypto or DeFi. But we can help you avoid obvious structural mistakes when you choose to use an IRA for part of your on-chain strategy.
        </p>
      </div>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="relative py-12 md:py-20 border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-xl bg-white/5 border border-white/10"
          >
            <p className="text-sm text-gray-400 leading-relaxed text-center">
              <strong className="text-gray-300">Disclaimer:</strong> Athenic does not provide investment, tax, or legal advice. We are not a custodian, broker, exchange, or investment adviser. Athenic provides technology and administrative support for self-directed IRA structures; users control their wallets, assets, and decisions. Cryptocurrency and DeFi involve risk and may result in loss of principal. Consult a licensed professional for advice specific to your situation.
            </p>
          </motion.div>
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
              Ready to See If Athenic Is a Fit?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              If you already use self-custodied DeFi and want to explore wrapping part of your strategy in a Roth IRA or Traditional IRA, we'd love to talk.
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
