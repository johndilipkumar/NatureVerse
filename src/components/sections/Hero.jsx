import React, { useRef, useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Play, ChevronDown, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FloatingParticles } from '@/components/ui/floating-particles'

export function Hero() {
  const heroRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth) * 100,
      y: (e.clientY / window.innerHeight) * 100,
    })
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full h-screen min-h-[700px] overflow-hidden"
    >
      {/* 4K Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/tput.mp4" type="video/mp4" />
      </video>

      {/* Subtle bottom gradient only */}
      <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-[1]" />

      {/* Mouse-follow light effect */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none transition-opacity duration-1000"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}% ${mousePos.y}%, rgba(124, 255, 178, 0.04), transparent 50%)`,
        }}
      />

      {/* Sunlight rays */}
      <div className="absolute top-0 right-0 w-full h-full z-[1] pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[10%] w-[300px] h-[120%] bg-gradient-to-b from-amber-200/20 via-amber-100/5 to-transparent rotate-[20deg] blur-xl" />
        <div className="absolute top-[-10%] right-[25%] w-[200px] h-[120%] bg-gradient-to-b from-amber-200/10 via-transparent to-transparent rotate-[15deg] blur-2xl" />
      </div>

      {/* Flying birds */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bird-fly"
            style={{
              top: `${15 + i * 8}%`,
              animationDelay: `${i * 3}s`,
              animationDuration: `${12 + i * 2}s`,
              opacity: 0.4 - i * 0.05,
            }}
          >
            <svg width="24" height="12" viewBox="0 0 24 12" fill="none" className="text-white/60">
              <path d="M0 6 Q6 0 12 6 Q18 0 24 6" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
        ))}
      </div>

      {/* Cloud movement */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute top-[5%] animate-cloud-drift opacity-10" style={{ animationDuration: '40s' }}>
          <div className="w-[400px] h-[100px] bg-white/20 rounded-full blur-3xl" />
        </div>
        <div className="absolute top-[15%] animate-cloud-drift opacity-5" style={{ animationDuration: '55s', animationDelay: '10s' }}>
          <div className="w-[600px] h-[80px] bg-white/20 rounded-full blur-3xl" />
        </div>
      </div>

      {/* Dust Particles */}
      <div className="absolute inset-0 z-[2]">
        <FloatingParticles count={40} type="dust" color="rgba(255,255,255,0.15)" speed={0.3} />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            >
              <Sparkles className="w-4 h-4 text-accent-glow" />
              <span className="text-xs font-inter text-white/70 uppercase tracking-widest">
                Immersive Experience
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="font-outfit text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-6"
            >
              Discover The{' '}
              <span className="text-gradient">Beauty</span>
              <br />
              Of Nature
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="font-inter text-base md:text-lg text-white/50 max-w-xl leading-relaxed mb-10"
            >
              Explore the world's most breathtaking landscapes, ecosystems, and
              wildlife through an immersive cinematic experience.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button variant="gradient" size="lg">
                Start Exploring
              </Button>
              <Button variant="outline" size="lg" className="gap-2">
                <Play className="w-4 h-4" />
                Watch Journey
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-inter text-white/30 uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 relative overflow-hidden">
          <div className="absolute inset-0 w-full bg-gradient-to-b from-emerald to-transparent animate-scroll-indicator" />
        </div>
        <ChevronDown className="w-4 h-4 text-white/20 animate-scroll-indicator" />
      </motion.div>
    </section>
  )
}
