'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function FinalCTA() {
  return (
    <section className="relative py-12 md:py-20 border-t border-white/5 bg-black">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent max-w-2xl mx-auto">
            Build your long-term gains without giving up self-custody.
          </h2>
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

