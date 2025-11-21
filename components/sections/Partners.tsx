'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const infrastructure = [
  {
    title: 'Regulated IRA Custodian',
    subtitle: 'Licensed and established administrator for the underlying IRA accounts.',
    body: 'Ensures your Roth IRA or Traditional IRA is fully compliant with IRS requirements.',
  },
  {
    title: 'Secure Account Architecture',
    subtitle: 'IRA-owned LLC checkbook structure using industry-standard workflows.',
    body: 'Built to support on-chain activity while staying within IRA rules.',
  },
  {
    title: 'Self-Custody Support',
    subtitle: 'Your wallet. Your keys.',
    body: 'Athenic connects compliant IRA infrastructure with the tools DeFi users already rely on.',
  },
]

const blockchains = [
  { name: 'Ethereum', logo: '/logos/eth.png' },
  { name: 'Solana', logo: '/logos/sol.png' },
  { name: 'Polygon', logo: '/logos/pol.png' },
  { name: 'Avalanche', logo: '/logos/ava.png' },
  { name: 'Base', logo: '/logos/bas.png' },
]

export default function Partners() {
  return (
    <section id="partners" className="relative py-12 md:py-24 border-t border-white/5 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Infrastructure & Compliance
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Athenic partners with a long-established, regulated IRA custodian to power the underlying retirement accounts—giving you institutional-grade compliance while you keep full wallet control.
          </p>
        </motion.div>

        {/* Infrastructure Cards */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {infrastructure.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200 group hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/10"
              >
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-primary-400 mb-3">{item.subtitle}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Supported Blockchains */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center text-gray-300">Supported Blockchains</h3>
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
      </div>
    </section>
  )
}

