'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export type FAQItem = {
  question: string
  answer: string
}

export type FAQSection = {
  title: string
  faqs: FAQItem[]
}

interface FAQProps {
  faqs?: FAQItem[]
  sections?: FAQSection[]
  title?: string
  subtitle?: string
  showDisclaimer?: boolean
  disclaimerText?: string
  className?: string
  id?: string
}

const defaultFaqs: FAQItem[] = [
  {
    question: 'What type of IRA is this? Roth IRA or Traditional?',
    answer: 'Athenic supports both Roth and Traditional IRAs. The account is self-directed and uses an IRA-owned LLC "checkbook" structure so you can interact with DeFi protocols through a wallet you control, while the assets sit inside the IRA wrapper.',
  },
  {
    question: 'Is this legal? How is this compliant?',
    answer: 'Self-directed IRAs have been used for alternative assets for many years. Athenic works with a licensed IRA custodian and uses an IRA-owned LLC structure to hold digital assets in a way designed to follow IRA rules. We don\'t provide legal or tax advice; you should consult your own professionals about your specific situation.',
  },
  {
    question: 'Who has custody of my assets?',
    answer: 'The IRA structure, via the custodian and IRA-owned LLC, is the legal owner of the assets. You interact with those assets through a wallet you control, but within the rules of the IRA. Athenic itself is not a custodian and does not take possession of your funds.',
  },
  {
    question: 'Why do I need a separate wallet just for my IRA?',
    answer: 'For compliance and clean recordkeeping, your IRA needs to be clearly separated from your personal funds. A dedicated wallet address makes it easier to track eligible activity, avoid prohibited transactions, and generate clean reports for your custodian and taxes. You create and control this wallet yourself — it\'s used only for IRA activity, and Athenic never has access to your private keys or seed phrase.',
  },
  {
    question: 'Can I use my IRA to invest in my own startup, protocol, etc.?',
    answer: 'No. IRS rules prohibit "self-dealing," which means you cannot use your IRA to invest in your own company or any company where you or close family members have significant or controlling interest. This ensures the IRA is used for retirement investing, not personal benefit.',
  },
  {
    question: 'Can Athenic tell me what to buy?',
    answer: 'No. Athenic is not an investment adviser and does not recommend specific assets or strategies. You choose how to use DeFi; we provide the compliant IRA structure and tooling around it.',
  },
  {
    question: 'What chains are supported?',
    answer: 'We focus on chains DeFi power users already rely on, including Ethereum, Solana, Base, Avalanche, and Polygon. Support may expand over time as the product evolves.',
  },
  {
    question: 'What happens if regulations change?',
    answer: 'If rules change, we\'ll work with our custodian and legal partners to adapt the IRA structure and workflows as needed. We can\'t guarantee outcomes, but our goal is to keep you informed and minimize disruption.',
  },
  {
    question: 'Do I need to be a DeFi expert to use this?',
    answer: 'Athenic is designed for people who already use self-custodied wallets and DeFi. We don\'t teach the basics of trading or protocol risk, but we aim to make the IRA structure around that activity as simple as possible.',
  },
  {
    question: 'How are fees structured?',
    answer: 'Fees include a setup fee and ongoing administrative fees for the IRA and LLC structure. Exact pricing and what\'s included will be shown on the Pricing page and in your onboarding documents.',
  },
]

const defaultDisclaimer = 'Athenic does not provide investment, tax, or legal advice. We are not a custodian, broker, exchange, or investment adviser. Athenic provides technology and administrative support for IRA/LLC structures; users control their wallets, assets, and decisions. Cryptocurrency involves risk and may result in loss of principal.'

export default function FAQ({
  faqs,
  sections,
  title = 'Frequently Asked Questions',
  subtitle = 'Common questions about Athenic and tax-advantaged DeFi.',
  showDisclaimer = true,
  disclaimerText = defaultDisclaimer,
  className = '',
  id = 'faq',
}: FAQProps) {
  const [openFAQIndex, setOpenFAQIndex] = useState<{ sectionIndex?: number; faqIndex: number } | null>(null)

  const toggleFAQ = (sectionIndex: number | undefined, faqIndex: number) => {
    const key = sectionIndex !== undefined ? `${sectionIndex}-${faqIndex}` : `flat-${faqIndex}`
    const currentKey = openFAQIndex?.sectionIndex !== undefined
      ? `${openFAQIndex.sectionIndex}-${openFAQIndex.faqIndex}`
      : openFAQIndex ? `flat-${openFAQIndex.faqIndex}` : null

    if (key === currentKey) {
      setOpenFAQIndex(null)
    } else {
      setOpenFAQIndex({ sectionIndex, faqIndex })
    }
  }

  // If sections are provided, use them; otherwise use flat faqs list
  const hasSections = sections && sections.length > 0
  const faqsToUse = faqs || defaultFaqs

  return (
    <section id={id} className={`relative py-12 md:py-24 border-t border-white/5 bg-gradient-to-b from-black via-accent-900/10 to-black ${className}`}>
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {title && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {title}
          </h2>
            {subtitle && (
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}

        {hasSections ? (
          // Render with sections
          <div>
            {sections.map((section, sectionIndex) => {
              return (
                <section
                  key={section.title}
                  className="relative py-12 md:py-16 border-b border-white/5 last:border-b-0"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                  >
                    <h3 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      {section.title}
                    </h3>
                    <div className="h-px w-24 bg-gradient-to-r from-primary-500 to-accent-500 mt-2" />
        </motion.div>

        <div className="space-y-4">
                    {section.faqs.map((faq, faqIndex) => {
                      const isOpen = openFAQIndex?.sectionIndex === sectionIndex && openFAQIndex?.faqIndex === faqIndex

                      return (
                        <motion.div
                          key={faqIndex}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.35, delay: faqIndex * 0.03 }}
                          className="rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 overflow-hidden hover:border-primary-500/50 transition-all duration-200"
                        >
                          <button
                            onClick={() => toggleFAQ(sectionIndex, faqIndex)}
                            className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                          >
                            <span className="text-lg font-semibold text-white pr-8">{faq.question}</span>
                            <motion.svg
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.3 }}
                              className="w-5 h-5 text-gray-400 flex-shrink-0"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </motion.svg>
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="px-6 py-4 text-gray-300 leading-relaxed border-t border-white/10">
                                  {faq.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>
        ) : (
          // Render flat list
          <div className="space-y-4">
            {faqsToUse.map((faq, index) => {
              const isOpen = openFAQIndex?.sectionIndex === undefined && openFAQIndex?.faqIndex === index

              return (
            <motion.div
              key={index}
                  initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
              className="rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 overflow-hidden"
            >
              <button
                    onClick={() => toggleFAQ(undefined, index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <span className="text-lg font-semibold text-white pr-8">{faq.question}</span>
                <motion.svg
                      animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-5 h-5 text-gray-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>
              <AnimatePresence>
                    {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 text-gray-300 leading-relaxed border-t border-white/10">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
              )
            })}
        </div>
        )}

        {/* Disclaimer */}
        {showDisclaimer && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 p-6 rounded-xl bg-white/5 border border-white/10"
        >
          <p className="text-sm text-gray-400 leading-relaxed text-center">
              <strong className="text-gray-300">Disclaimer:</strong> {disclaimerText}
          </p>
        </motion.div>
        )}
      </div>
    </section>
  )
}
