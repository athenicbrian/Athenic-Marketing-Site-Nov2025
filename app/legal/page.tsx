'use client'

import { motion } from 'framer-motion'

export default function LegalPage() {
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
              Legal & Disclosures
        </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              Important information about how Athenic works, what we do and don't do, and the risks associated with crypto and DeFi inside a self-directed IRA.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 1 — Who Athenic Is (and Isn't) */}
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
              Who Athenic Is (and Isn't)
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Athenic LLC ("Athenic") is a technology platform that helps users establish and operate self-directed Roth and Traditional IRAs designed for on-chain activity. Athenic is <strong className="text-white">not</strong> an exchange, custodian, trust company, broker, dealer, broker-dealer, investment adviser, investment manager, or funding portal.
              </p>
              <p>
                Athenic is not affiliated with—and does not endorse—any cryptocurrency, blockchain token, protocol, or investment strategy.
              </p>
              <p>
                We provide the technology, workflows, and administrative routing needed to support a self-directed IRA structured for crypto and DeFi. You choose how to use your IRA; Athenic does not direct or manage your investments.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2 — Custodian Relationship */}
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
              Custodian Relationship
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Athenic is not the custodian of your IRA. All IRAs are opened with and legally held by a regulated third-party custodian. The custodian owns the IRA assets and handles all IRS-required reporting for the account.
              </p>
              <p>
                Athenic provides the IRA-owned LLC formation, wallet infrastructure guidance, transaction routing tools, and ongoing administration necessary to maintain the self-directed structure. Athenic does not have authority over your account, investment decisions, or assets.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3 — No Investment, Tax, or Legal Advice */}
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
              No Investment, Tax, or Legal Advice
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Nothing on this website constitutes investment, tax, financial, or legal advice. All content is for informational purposes only and is not tailored to any specific individual.
              </p>
              <p>
                You are solely responsible for your own investment decisions and should consult qualified professionals before taking action. Athenic does not recommend or endorse any asset, protocol, chain, wallet, security, yield strategy, or investment approach.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 4 — Not an Offer or Solicitation */}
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
              Not an Offer or Solicitation
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Nothing on this website constitutes an offer to sell, a solicitation of an offer to buy, or a recommendation of any security, cryptocurrency, or investment strategy. Mentions of third-party services, protocols, chains, or assets are strictly for informational and illustrative purposes.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 5 — Self-Custody & Key Responsibility */}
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
              Self-Custody & Key Responsibility
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Athenic does not hold private keys, seed phrases, or wallet credentials. Users control their own wallets at all times, including the IRA-dedicated wallet required for compliance. Losing access to your wallet may result in the permanent loss of IRA assets. You are solely responsible for secure key management.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 6 — Risks of Cryptocurrency and DeFi */}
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
              Risks of Cryptocurrency and DeFi
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Cryptocurrency markets are volatile and speculative. Prices can fluctuate significantly and may result in total loss of principal.
              </p>
              <p className="font-semibold text-white mt-4">
                DeFi protocols introduce additional risks, including (but not limited to):
              </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Smart contract failure or exploits</li>
                <li>Protocol insolvency</li>
                <li>Bridge and cross-chain risks</li>
                <li>Oracles, liquidity, or governance failures</li>
                <li>Stablecoin de-pegs</li>
                <li>Slashing or validator risk</li>
                <li>Counterparty and operational failures</li>
          </ul>
              <p className="mt-4">
                Athenic makes no guarantees regarding yield, performance, protocol safety, liquidity, or future outcomes.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 7 — Accuracy, Completeness, and "As-Is" Information */}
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
              Accuracy, Completeness, and "As-Is" Information
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                All information on this website is provided "as is" and may contain inaccuracies or omissions. Athenic makes no representation or warranty as to the accuracy, completeness, or timeliness of any information presented. We are not obligated to update content as markets, regulations, or technology evolve.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 8 — Third-Party Links and Services */}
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
              Third-Party Links and Services
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Athenic may reference or link to third-party sites, wallets, custodians, protocols, tools, or services. Athenic does not control these third parties and is not responsible for their security, accuracy, performance, or compliance. Use of third-party tools is at your own risk.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 9 — Eligibility & Jurisdiction */}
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
              Eligibility & Jurisdiction
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Athenic's services are intended only for U.S. taxpayers eligible to open U.S. IRAs. Nothing on this website is intended for users in jurisdictions where such services would be illegal or restricted.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 10 — Limitation of Liability */}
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
              Limitation of Liability
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                To the fullest extent permitted by law, Athenic disclaims all liability for any direct, indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of this website, the Athenic platform, or any information provided herein.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 11 — Updates to These Disclosures */}
      <section className="relative py-12 md:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Updates to These Disclosures
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Athenic may update this Legal & Disclosures page at any time. Continued use of the website indicates acceptance of any updates.
              </p>
            </div>
          </motion.div>
      </div>
      </section>
    </div>
  )
}
