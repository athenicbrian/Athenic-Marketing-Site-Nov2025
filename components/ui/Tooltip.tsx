'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface TooltipProps {
  text: string
  details: string
}

export default function Tooltip({ text, details }: TooltipProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <span className="relative inline-flex items-center">
      <span>{text}</span>
      <button
        type="button"
        className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white text-xs font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-black"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label="More information"
      >
        ?
      </button>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 bottom-full mb-2 w-64 p-3 rounded-lg bg-gray-900 border border-white/20 text-sm text-gray-200 shadow-lg z-50 pointer-events-none"
            style={{ transform: 'translateX(-50%)' }}
          >
            <p className="leading-relaxed">{details}</p>
            {/* Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1">
              <div className="w-2 h-2 bg-gray-900 border-r border-b border-white/20 transform rotate-45"></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  )
}

