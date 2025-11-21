'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import HeroBackground from './HeroBackground'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Interactive background with marquee and gradients */}
      <HeroBackground />

      {/* Readability overlay - dark gradient behind content */}
      <div className="absolute inset-0 z-[5] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Beta Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-2 mb-8 border border-primary-500/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-400"></span>
            </span>
            <span className="text-sm font-medium text-primary-300">Early Access Available</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-primary-100 to-accent-100 bg-clip-text text-transparent max-w-3xl mx-auto"
          >
            Pur Your DeFi inside a
            <br />
            <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              Tax-Advantaged IRA.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Stop paying taxes you don't need to. Keep full wallet control while your DeFi gains grow inside a Roth IRA or Traditional IRA.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/get-started"
              className="rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70"
            >
              Join the Early Access List
            </Link>
            <Link
              href="#how-it-works"
              className="rounded-md border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-all"
            >
              See How Athenic Works
            </Link>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-sm text-gray-400 mt-4"
          >
            We onboard new users in limited batches — join the list to secure your spot.
          </motion.p>
        </motion.div>

      </div>
    </section>
  )
}

