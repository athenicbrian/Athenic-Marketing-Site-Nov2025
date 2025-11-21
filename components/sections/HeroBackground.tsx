'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const marqueeText = 'ATHENIC • TAX-ADVANTAGED DEFI • SELF-CUSTODY • '

export default function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  // Motion values for parallax rotation
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 150 }
  const smoothRotateX = useSpring(rotateX, springConfig)
  const smoothRotateY = useSpring(rotateY, springConfig)

  // Check for prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }
    
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        
        // Calculate normalized position (-1 to 1)
        const x = (e.clientX - centerX) / (rect.width / 2)
        const y = (e.clientY - centerY) / (rect.height / 2)
        
        // Set rotation values (very subtle tilt, max ~1.5 degrees)
        rotateX.set(y * 1.5)
        rotateY.set(x * -1.5)
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('mousemove', handleMouseMove)
      return () => container.removeEventListener('mousemove', handleMouseMove)
    }
  }, [rotateX, rotateY, prefersReducedMotion])

  // Repeat text for seamless marquee
  const repeatedText = Array(8).fill(marqueeText).join('')

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
    >
      {/* Base gradient layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-black to-accent-900/20" />
      
      {/* Gradient glow overlays */}
      <div 
        className="absolute top-1/4 left-1/4 w-[800px] h-[800px] rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, rgba(99, 102, 241, 0.1) 50%, transparent 100%)',
        }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(168, 85, 247, 0.1) 50%, transparent 100%)',
        }}
      />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.3) 0%, rgba(14, 165, 233, 0.05) 50%, transparent 100%)',
        }}
      />

      {/* Parallax container for marquee layers */}
      <motion.div
        className="absolute inset-0"
        style={{
          rotateX: prefersReducedMotion ? 0 : smoothRotateX,
          rotateY: prefersReducedMotion ? 0 : smoothRotateY,
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.12, ease: 'easeOut' }}
      >
        {/* Top marquee row - moves left */}
        <div className="absolute top-[20%] left-0 w-full overflow-hidden">
          <div className={`marquee-left flex whitespace-nowrap ${prefersReducedMotion ? 'marquee-paused' : ''}`}>
            <span className="text-[120px] md:text-[180px] lg:text-[240px] font-black uppercase tracking-tighter text-white/[0.12] select-none">
              {repeatedText}
            </span>
            <span className="text-[120px] md:text-[180px] lg:text-[240px] font-black uppercase tracking-tighter text-white/[0.12] select-none" aria-hidden="true">
              {repeatedText}
            </span>
          </div>
        </div>

        {/* Bottom marquee row - moves right */}
        <div className="absolute bottom-[20%] left-0 w-full overflow-hidden">
          <div className={`marquee-right flex whitespace-nowrap ${prefersReducedMotion ? 'marquee-paused' : ''}`}>
            <span className="text-[120px] md:text-[180px] lg:text-[240px] font-black uppercase tracking-tighter text-white/[0.12] select-none">
              {repeatedText}
            </span>
            <span className="text-[120px] md:text-[180px] lg:text-[240px] font-black uppercase tracking-tighter text-white/[0.12] select-none" aria-hidden="true">
              {repeatedText}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50" />
    </div>
  )
}

