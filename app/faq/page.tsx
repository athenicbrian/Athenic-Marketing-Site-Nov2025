'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import FAQ, { FAQSection } from '@/components/sections/FAQ'

const faqSections: FAQSection[] = [
  {
    title: 'Getting Started',
    faqs: [
      {
        question: 'What is Athenic?',
        answer: 'Athenic is a platform that helps you open a self-directed Roth IRA or Traditional IRA designed for on-chain activity. You keep self-custody of your wallet; we handle IRS-required reporting and structure.',
      },
      {
        question: 'How does a self-directed IRA work for crypto and DeFi?',
        answer: 'A self-directed IRA allows you to hold alternative assets (like crypto) inside a tax-advantaged retirement account. Athenic structures the account so you can use DeFi without giving up custody.',
      },
      {
        question: 'Who is Athenic built for?',
        answer: 'People who already use DeFi and self-custodied wallets. If you don\'t use MetaMask, Phantom, or similar tools, this product is probably not a fit.',
      },
    ],
  },
  {
    title: 'Wallets & Self-Custody',
    faqs: [
      {
        question: 'Do I keep full custody of my wallet?',
        answer: 'Yes. Athenic never has access to your private keys or seed phrase.',
      },
      {
        question: 'Do I need to create a new wallet?',
        answer: 'Yes. IRS rules require a wallet dedicated only to IRA activity. You must create a brand-new wallet that has zero prior personal transactions.',
      },
      {
        question: 'Can I use a hardware wallet?',
        answer: 'Yes—Ledger, Trezor, Keystone, and others are supported.',
      },
      {
        question: 'Can I connect multiple wallets?',
        answer: 'Core: One on-chain IRA address. Pro: Up to three addresses across any supported chain.',
      },
    ],
  },
  {
    title: 'Funding & Rollovers',
    faqs: [
      {
        question: 'How do I fund my IRA?',
        answer: 'Via rollover or new annual contributions (subject to IRS limits).',
      },
      {
        question: 'How long do rollovers take?',
        answer: 'Typically 3–7 business days depending on custodian.',
      },
      {
        question: 'Is there a rollover fee?',
        answer: 'Core includes one rollover; additional rollovers are $99. Pro includes unlimited rollovers.',
      },
    ],
  },
  {
    title: 'Supported Chains & DeFi Usage',
    faqs: [
      {
        question: 'Which chains do you support?',
        answer: 'Ethereum, Solana, Base, Avalanche, and Polygon.',
      },
      {
        question: 'Can I trade, LP, or stake inside the IRA?',
        answer: 'Yes. Eligible gains remain inside the IRA wrapper.',
      },
      {
        question: 'Are all DeFi protocol interactions allowed?',
        answer: 'You must avoid prohibited transactions, self-dealing, and disqualified persons.',
      },
    ],
  },
  {
    title: 'IRS Rules & Restrictions',
    faqs: [
      {
        question: 'What can I NOT do?',
        answer: 'You cannot use your IRA for personal benefit, transfer assets between personal and IRA wallets, invest in your own startup, trade with yourself, or transact with disqualified persons.',
      },
      {
        question: 'Who is a disqualified person?',
        answer: 'You, spouse, parents, grandparents, children, grandchildren, and entities controlled by them.',
      },
      {
        question: 'Can I withdraw funds anytime?',
        answer: 'Early withdrawals may incur taxes and penalties.',
      },
    ],
  },
  {
    title: 'Pricing & Plans',
    faqs: [
      {
        question: 'Do you charge AUM fees?',
        answer: 'No, only flat fees.',
      },
      {
        question: 'What\'s the difference between Core and Pro?',
        answer: 'Core = 1 chain. Pro = multi-chain, more addresses, priority support.',
      },
      {
        question: 'Can I upgrade later?',
        answer: 'Yes.',
      },
    ],
  },
  {
    title: 'Security & Compliance',
    faqs: [
      {
        question: 'Is Athenic a custodian?',
        answer: 'No. A regulated custodian holds the IRA; Athenic provides the DeFi wrapper and tech.',
      },
      {
        question: 'Does Athenic hold my crypto?',
        answer: 'No. You self-custody everything.',
      },
      {
        question: 'Do I get tax forms?',
        answer: 'Yes—Forms 5498, 1099-R, and other required reporting.',
      },
    ],
  },
  {
    title: 'General',
    faqs: [
      {
        question: 'Is this financial or tax advice?',
        answer: 'No. Consult a licensed professional.',
      },
      {
        question: 'Is Athenic available outside the U.S.?',
        answer: 'Only U.S. taxpayers can open a U.S. IRA.',
      },
    ],
  },
]

export default function FAQPage() {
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
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about self-directed IRAs for DeFi and crypto.
            </p>
            <p className="text-base text-gray-400 mb-8 max-w-xl mx-auto">
              From wallets and custody to IRS rules and rollovers—find answers to common questions.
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
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Component with Sections */}
      <FAQ
        sections={faqSections}
        title=""
        subtitle=""
        showDisclaimer={false}
        className="border-t-0"
      />

      {/* Disclaimer Section */}
      <section className="relative py-12 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-xl bg-white/5 border border-white/10"
          >
            <p className="text-sm text-gray-400 leading-relaxed text-center">
              <strong className="text-gray-300">Disclaimer:</strong> Athenic does not provide investment, tax, or legal advice. We are not a custodian, broker, exchange, or investment adviser. Athenic provides technology and administrative support for self-directed IRA structures; users control their wallets, assets, and decisions. Cryptocurrency involves risk and may result in loss of principal. Consult a licensed professional for advice specific to your situation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="relative py-12 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent max-w-2xl mx-auto">
              Still Have Questions?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Our team is here to help you understand how self-directed IRAs work with DeFi and whether Athenic is right for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70"
              >
                Contact Us
              </Link>
              <Link
                href="/get-started"
                className="rounded-md border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-all"
              >
                Get Early Access
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
