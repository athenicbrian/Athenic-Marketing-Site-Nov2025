'use client'

import { motion } from 'framer-motion'

const features = [
  {
    title: 'IRA/LLC Entity Setup & Maintenance',
    description: 'We establish and maintain the self-directed IRA and IRA-owned LLC (checkbook IRA) that wraps your account.',
    details: ['Entity formation', 'Compliance documentation', 'Ongoing maintenance', 'Coordination with IRA custodian requirements'],
  },
  {
    title: 'Funding & On-Ramping',
    description: 'Move funds from existing IRAs or a bank account into your Athenic IRA, then into the wallet you control.',
    details: ['ACH transfers', 'Bank account linking', 'Crypto conversion', 'Multi-chain routing'],
  },
  {
    title: 'Self-Custodial Wallet Connection',
    description: 'Connect the wallet you already use for DeFi. The IRA structure owns the assets; you keep full key control.',
    details: ['Multi-chain support', 'Wallet connection', 'On-chain activity tracking', 'Transaction history'],
  },
  {
    title: 'Compliance-Supporting Workflows',
    description: 'Tools and reporting designed to keep the IRA structure compliant without interfering with your DeFi strategies.',
    details: ['Transaction reporting', 'Tax documentation', 'Compliance views', 'Audit support'],
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-12 md:py-24 border-t border-white/5 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            What Athenic Provides
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The self-directed IRA infrastructure and compliance wrapper. You control the wallet and strategies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200 group hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/10"
            >
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 mb-4 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-2">
                {feature.details.map((detail) => (
                  <li key={detail} className="flex items-center text-sm text-gray-300">
                    <svg className="w-5 h-5 text-primary-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {detail}
                  </li>
                ))}
              </ul>
              
              {/* Hover effect gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:to-accent-500/10 transition-all opacity-0 group-hover:opacity-100 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

