'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Timeline from '@/components/Timeline'

const steps = [
  {
    number: '01',
    title: 'Open an Athenic Self-Directed IRA',
    description: 'We help you open a self-directed Roth IRA or Traditional IRA. (No mention of LLC here.)',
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

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-12 md:py-24 border-t border-white/5 bg-gradient-to-b from-black via-primary-900/10 to-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            How Athenic Works
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Simple flow: we build the wrapper, you keep control of your wallet and strategies.
          </p>
        </motion.div>

        <Timeline steps={steps} id="how-it-works-timeline" />

        {/* CTA after How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-xl md:text-2xl text-gray-300 mb-6 max-w-2xl mx-auto">
            Ready to wrap your self-custodied DeFi in a tax-advantaged IRA?
          </p>
          <Link
            href="/get-started"
            className="inline-block rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70"
          >
            Join the Early Access List
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

