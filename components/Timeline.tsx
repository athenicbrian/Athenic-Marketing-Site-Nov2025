'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useState, useEffect, useCallback } from 'react'

interface Step {
  number: string
  title: string
  description: string
}

interface TimelineProps {
  steps: Step[]
  id?: string
}

type StepCardProps = {
  step: Step
  index: number
  delay: number
  cardRef: (el: HTMLDivElement | null) => void
  circleRef: (el: HTMLDivElement | null) => void
  isActive: boolean
  isCompleted: boolean
}

function StepCard({ step, index, delay, cardRef, circleRef, isActive, isCompleted }: StepCardProps) {
  return (
    <div className="relative flex items-start gap-6 md:gap-10">
      {/* Circle column - aligned with card top */}
      <div className="flex-shrink-0 flex items-start pt-2 md:w-16">
        <motion.div
          ref={circleRef as any}
          initial={{ scale: 0.9, opacity: 0.5 }}
          animate={{
            scale: isActive ? 1.1 : isCompleted ? 1 : 0.9,
            opacity: isActive ? 1 : isCompleted ? 0.8 : 0.4,
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full text-sm font-semibold tracking-tight border transition-all
            ${
              isActive
                ? 'bg-gradient-to-br from-primary-600 to-accent-600 text-white shadow-[0_0_25px_rgba(129,140,248,0.55)] border-primary-500/50'
                : isCompleted
                ? 'bg-primary-600/20 text-primary-300 border-primary-500/30'
                : 'bg-white/8 text-gray-400 border-white/10'
            }
          `}
        >
          {step.number}
        </motion.div>
      </div>

      {/* Card column */}
      <motion.div
        ref={cardRef as any}
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: isActive || isCompleted ? 1 : 0.7,
          y: 0,
        }}
        transition={{ duration: 0.5, delay }}
        className="flex-1"
      >
        <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary-500/50 transition-all duration-200 group hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/10">
          <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary-300 transition-colors">
            {step.title}
          </h3>
          <p className="text-gray-300 text-base leading-relaxed">
            {step.description}
          </p>

          {/* Hover overlay */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:to-accent-500/10 transition-all opacity-0 group-hover:opacity-100 pointer-events-none" />
        </div>
      </motion.div>
    </div>
  )
}

export default function Timeline({ steps, id = 'timeline' }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const circleRefs = useRef<(HTMLDivElement | null)[]>([])
  const lineHeight = useMotionValue(0)
  const smoothLineHeight = useSpring(lineHeight, { damping: 25, stiffness: 150 })
  const lineHeightPercent = useTransform(smoothLineHeight, (v) => `${v}%`)

  // Function to calculate and update line height
  const updateLineHeight = useCallback(() => {
    if (!containerRef.current || circleRefs.current.length === 0) return

    const activeCircle = circleRefs.current[activeIndex]
    if (!activeCircle) return

    // Get positions relative to the container
    const containerRect = containerRef.current.getBoundingClientRect()
    const circleRect = activeCircle.getBoundingClientRect()
    
    // Calculate circle center relative to container top
    const circleCenterRelative = (circleRect.top - containerRect.top) + (circleRect.height / 2)

    // Get the total height of the container
    const containerHeight = containerRef.current.offsetHeight

    if (containerHeight === 0) return // Avoid division by zero

    // Calculate percentage
    const percentage = (circleCenterRelative / containerHeight) * 100

    // Update the motion value
    lineHeight.set(Math.max(0, Math.min(100, percentage)))
  }, [activeIndex, lineHeight])

  // Update line height when activeIndex changes
  useEffect(() => {
    // Small delay to ensure DOM is updated
    const timeoutId = setTimeout(() => {
      updateLineHeight()
    }, 10)
    return () => clearTimeout(timeoutId)
  }, [activeIndex, updateLineHeight])

  // Determine which card is closest to viewport center
  const updateActiveIndex = useCallback(() => {
    if (!containerRef.current || cardRefs.current.length === 0) return

    const viewportCenter = window.scrollY + window.innerHeight / 2
    let closestIndex = activeIndex // Start with current to prevent flicker
    let closestDistance = Infinity

    // Check if we're above the first card
    const firstCard = cardRefs.current[0]
    if (firstCard) {
      const firstRect = firstCard.getBoundingClientRect()
      const firstTop = window.scrollY + firstRect.top
      if (viewportCenter < firstTop) {
        setActiveIndex(0)
        return
      }
    }

    // Check if we're below the last card
    const lastCard = cardRefs.current[cardRefs.current.length - 1]
    if (lastCard) {
      const lastRect = lastCard.getBoundingClientRect()
      const lastBottom = window.scrollY + lastRect.bottom
      if (viewportCenter > lastBottom) {
        setActiveIndex(cardRefs.current.length - 1)
        return
      }
    }

    // Find card closest to viewport center
    cardRefs.current.forEach((card, index) => {
      if (!card) return

      const rect = card.getBoundingClientRect()
      const cardCenter = window.scrollY + rect.top + rect.height / 2
      const distance = Math.abs(viewportCenter - cardCenter)

      // Card is considered visible if it intersects with viewport center
      const cardTop = window.scrollY + rect.top
      const cardBottom = window.scrollY + rect.bottom
      const isVisible = cardTop <= viewportCenter && cardBottom >= viewportCenter

      if (isVisible && distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    // Only update if we found a valid card (prevents flicker)
    if (closestDistance < Infinity) {
      setActiveIndex(closestIndex)
    }
  }, [activeIndex])

  // Set up scroll listener
  useEffect(() => {
    const handleScroll = () => {
      updateActiveIndex()
    }

    const handleResize = () => {
      updateActiveIndex()
      updateLineHeight()
    }

    // Initial check
    updateActiveIndex()
    updateLineHeight()

    // Throttle scroll events for performance
    let ticking = false
    const throttledScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', throttledScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', throttledScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [updateActiveIndex, updateLineHeight])

  // Callback to set card refs
  const setCardRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    cardRefs.current[index] = el
  }, [])

  // Callback to set circle refs
  const setCircleRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    circleRefs.current[index] = el
  }, [])

  return (
    <div ref={containerRef} id={id} className="relative">
      <div className="relative max-w-6xl mx-auto">
        {/* Vertical line behind all steps - positioned to run through circle centers */}
        <div className="pointer-events-none absolute left-6 md:left-7 top-0 bottom-0 flex flex-col items-center">
          {/* Background inactive line */}
          <div className="w-px h-full bg-white/10" />

          {/* Active gradient line that fills to active step */}
          <motion.div
            className="absolute top-0 w-px bg-gradient-to-b from-primary-500 to-accent-500"
            style={{ height: lineHeightPercent }}
          />
        </div>

        <div className="space-y-12 md:space-y-16 pl-8 md:pl-0">
          {steps.map((step, index) => {
            const isActive = index === activeIndex
            const isCompleted = index < activeIndex

            return (
              <StepCard
                key={step.number}
                step={step}
                index={index}
                delay={index * 0.08}
                cardRef={setCardRef(index)}
                circleRef={setCircleRef(index)}
                isActive={isActive}
                isCompleted={isCompleted}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
