import React, { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'
import { FloatingParticles } from '@/components/ui/floating-particles'

export function CTA() {
  const btnRef = useRef(null)
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 })

  const handleBtnMouseMove = useCallback((e) => {
    if (!btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setBtnPos({ x: x * 0.3, y: y * 0.3 })
  }, [])

  const handleBtnMouseLeave = () => setBtnPos({ x: 0, y: 0 })

  return (
    <CinematicSection id="contact" className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/cta-backdrop.png"
          alt="Aerial view of pristine forest"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#050505]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50" />
      </div>

      {/* Fireflies */}
      <div className="absolute inset-0">
        <FloatingParticles count={30} type="fireflies" speed={0.3} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 py-20 max-w-4xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-inter text-emerald uppercase tracking-[0.3em] mb-6 block"
        >
          Take Action
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
          className="font-outfit text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        >
          Protect What
          <br />
          <span className="text-gradient">Inspires You</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="font-inter text-base md:text-lg text-white/50 max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Join millions helping preserve Earth's natural wonders for future generations.
          Every action counts.
        </motion.p>

        {/* Magnetic Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="inline-block"
        >
          <div
            ref={btnRef}
            onMouseMove={handleBtnMouseMove}
            onMouseLeave={handleBtnMouseLeave}
            style={{ transform: `translate(${btnPos.x}px, ${btnPos.y}px)` }}
            className="transition-transform duration-200 ease-out"
          >
            <button className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-emerald via-accent-glow to-emerald text-background font-outfit font-semibold text-lg overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(124,255,178,0.4)] hover:scale-105 cursor-pointer">
              {/* Shimmer effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <span className="relative z-10">Join The Movement</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </CinematicSection>
  )
}
