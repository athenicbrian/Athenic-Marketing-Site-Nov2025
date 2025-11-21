'use client'

import { motion } from 'framer-motion'

export default function IRABasicsPage() {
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
          IRA Basics
        </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              A simple guide to how retirement accounts work — and how a self-directed IRA lets you use DeFi inside a tax-advantaged structure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section — Long-Term Tax Advantage of Using an IRA */}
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
              The Difference Between Using an IRA and Not Using One
            </h2>

            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                DeFi creates constant taxable events — swaps, LPing, staking, rebalancing.
                In a normal wallet, those gains are taxed each year as income or short-term
                capital gains, which drags down compounding over decades.
              </p>

              <p className="font-semibold text-white mt-4">
                Example: 30 years of the same DeFi strategy
              </p>

              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Starting capital: <span className="font-semibold text-white">$50,000</span></li>
                <li>Strategy return (before taxes): <span className="font-semibold text-white">10% per year</span></li>
                <li>Short-term tax rate on gains (outside an IRA): <span className="font-semibold text-white">35%</span></li>
                <li>Time horizon: <span className="font-semibold text-white">30 years</span> (e.g. age 35 → 65)</li>
              </ul>

              <div className="mt-6 space-y-2">
                <p>
                  <span className="font-semibold text-white">Without an IRA (taxed each year):</span>{' '}
                  your $50,000 grows to roughly <span className="font-semibold text-white">$330,000</span>.
                </p>
                <p>
                  <span className="font-semibold text-white">Inside an IRA (no annual tax drag):</span>{' '}
                  the same strategy grows to roughly <span className="font-semibold text-white">$870,000</span>.
                </p>
              </div>

              <p className="mt-4 text-xl font-semibold text-primary-300">
                ≈ $540,000 more — just by running the same strategy inside a tax-advantaged IRA instead of a taxable wallet.
              </p>

              <p className="mt-4 text-xs text-gray-500">
                Numbers simplified for illustration only; assumptions may not reflect your situation. 
                Crypto and DeFi are risky, and past performance is not indicative of future results. 
                This is not tax or investment advice — talk to a professional about your specific case.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 1 — What Is an IRA? */}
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
              What Is an IRA (and why does it matter?)
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                An IRA is a tax-advantaged retirement account in the U.S. designed to help you invest for the long term.
              </p>
              <p>
                There are two primary types of IRAs:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong className="text-white">Traditional IRA</strong> — contribute pre-tax, grow tax-deferred, pay taxes on withdrawals later.
                </li>
                <li>
                  <strong className="text-white">Roth IRA</strong> — contribute post-tax, grow tax-free, withdraw tax-free in retirement.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEW SECTION — Roth vs Traditional */}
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
              Roth vs Traditional IRAs — Quick Comparison
            </h2>
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-white">Roth IRA</h3>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Pay taxes now (post-tax contributions)</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Growth and withdrawals in retirement are 100% tax-free</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Best if you expect to be in a higher tax bracket later</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Income limits apply for eligibility</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Withdraw contributions anytime (earnings still restricted)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-white">Traditional IRA</h3>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Pay taxes later (pre-tax or tax-deductible contributions)</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Growth is tax-deferred, withdrawals taxed as income</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Best if you want to lower taxable income today</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>No income limits to contribute</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Required minimum distributions (RMDs) at retirement age</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2 — IRS Contribution Rules */}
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
              IRS Contribution Rules (Simplified)
            </h2>
            <ul className="space-y-3 text-gray-300 leading-relaxed">
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Annual limit: $7,000 (or $8,000 if 50+).</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Income limits apply for Roth IRAs.</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Withdrawals before age 59½ may incur taxes and penalties.</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Qualified Roth withdrawals are tax-free.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Section 3 — What Can You Invest In? */}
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
              What Can You Invest In?
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Traditional brokerages limit you to stocks and funds. Self-directed IRAs allow alternative assets such as crypto, real estate, private companies, and more.
              </p>
              <p>
                Athenic builds on this by providing a compliant IRA structure specifically for DeFi users.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 4 — What You Can't Do */}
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
              What You Can't Do (IRS Rules)
            </h2>
            <ul className="space-y-3 text-gray-300 leading-relaxed">
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>No personal benefit.</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>No self-dealing with yourself, your spouse, parents, grandparents, children, grandchildren, or entities you control.</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>No mixing personal wallets with IRA wallets.</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>No personal use of assets owned by the IRA.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Section 5 — Why Crypto Inside an IRA */}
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
              Why Use a Crypto or DeFi IRA?
            </h2>
            <ul className="space-y-3 text-gray-300 leading-relaxed">
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Tax-free or tax-deferred growth of DeFi activity.</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>No taxable events for trades inside the IRA wrapper.</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Long-term compound growth without tax drag.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Section 6 — Why Most DeFi Users Haven't Used IRAs */}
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
              Why Most DeFi Users Haven't Used IRAs
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Traditional custodians aren't built for crypto. They don't support self-custody, have outdated interfaces, require manual paperwork, and charge high fees.
              </p>
              <p>
                Athenic solves these problems with modern onboarding, multi-chain support, compliant self-custody, and flat pricing.
        </p>
      </div>
          </motion.div>
        </div>
      </section>

      {/* Section 7 — Disclaimer */}
      <section className="relative py-12 md:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-xl bg-white/5 border border-white/10"
          >
            <p className="text-sm text-gray-400 leading-relaxed text-center">
              <strong className="text-gray-300">Disclaimer:</strong> Athenic does not provide investment, tax, or legal advice. Consult qualified professionals. Self-directed IRAs require strict compliance with IRS rules.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
