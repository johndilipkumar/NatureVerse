import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Wildlife Photographer',
    text: 'NatureVerse opened my eyes to ecosystems I never knew existed. The immersive experience is unlike anything I\'ve encountered — it\'s like stepping into another world entirely.',
    rating: 5,
  },
  {
    name: 'Dr. James Okafor',
    role: 'Marine Biologist',
    text: 'As a scientist, I appreciate the accuracy and depth of the environmental data presented. NatureVerse makes conservation accessible and emotionally compelling for everyone.',
    rating: 5,
  },
  {
    name: 'Elena Vasquez',
    role: 'Environmental Activist',
    text: 'This platform has transformed how we communicate the urgency of conservation. The visual storytelling is breathtaking and inspires real action from our community.',
    rating: 5,
  },
  {
    name: 'Kai Tanaka',
    role: 'Nature Explorer',
    text: 'I\'ve traveled to 60+ countries documenting nature, and NatureVerse captures the essence of these places perfectly. It\'s the next best thing to being there.',
    rating: 5,
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  // Auto-scroll
  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  }

  return (
    <CinematicSection className="section-padding relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Header */}
        <span className="cinematic-reveal text-xs font-inter text-emerald uppercase tracking-[0.3em] mb-4 block">
          Testimonials
        </span>
        <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl font-bold leading-tight mb-16">
          Voices From The
          <br />
          <span className="text-gradient">Community</span>
        </h2>

        {/* Carousel */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="absolute w-full"
            >
              <div className="glass-card p-8 md:p-12 max-w-3xl mx-auto">
                <Quote className="w-10 h-10 text-emerald/30 mb-6 mx-auto" />
                
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="font-inter text-base md:text-lg text-white/70 leading-relaxed mb-8 italic">
                  "{testimonials[current].text}"
                </p>

                <div>
                  <div className="font-outfit text-lg font-semibold text-white">
                    {testimonials[current].name}
                  </div>
                  <div className="font-inter text-sm text-emerald/70">
                    {testimonials[current].role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 bg-emerald' : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </CinematicSection>
  )
}
