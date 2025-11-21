'use client'

import { motion } from 'framer-motion'

const benefits = [
  {
    title: 'Self-Custody + Compliant Wrapper',
    description: 'You keep your keys and your strategy. We handle the compliant IRA/LLC structure and admin.',
    icon: '💼',
  },
  {
    title: 'Built for DeFi Power Users',
    description: 'Designed for people already using MetaMask, Phantom, LPs, and bridges. No training wheels.',
    icon: '⚡',
  },
  {
    title: 'Multi-Chain Support',
    description: 'Ethereum, Solana, Base, Avalanche, and Polygon. Use the chains you already know.',
    icon: '🔗',
  },
  {
    title: 'Tax-Advantaged Growth',
    description: 'On-chain gains stay inside a self-directed Roth IRA or Traditional IRA. No investment advice or guarantees—just compliant structure for your long-term gains.',
    icon: '📈',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="overview" className="relative py-12 md:py-24 border-t border-white/5 bg-gradient-to-b from-black via-black to-primary-900/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Why Athenic
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Athenic is a DeFi-native IRA platform for self-custodied investors. We wrap the on-chain activity you already do in a self-directed Roth IRA or Traditional IRA structure, so gains stay tax-advantaged.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200 group hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/10"
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary-300 transition-colors">
                {benefit.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {benefit.description}
              </p>
              
              {/* Hover effect gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:to-accent-500/10 transition-all opacity-0 group-hover:opacity-100 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

