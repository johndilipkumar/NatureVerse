import React from 'react'
import { Waves, Droplets, Fish, Anchor } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'
import { GlowingEffect } from '@/components/ui/glowing-effect'

const riverFacts = [
  {
    icon: <Waves className="w-5 h-5" />,
    title: 'River Networks',
    text: 'The world\'s rivers collectively flow over 2.5 million km, creating vital corridors of life across every continent.',
  },
  {
    icon: <Fish className="w-5 h-5" />,
    title: 'Aquatic Biodiversity',
    text: 'Freshwater ecosystems support 12% of all known species despite covering less than 1% of Earth\'s surface.',
  },
  {
    icon: <Droplets className="w-5 h-5" />,
    title: 'Water Cycle',
    text: 'Rivers transport nutrients and sediments that nourish floodplains, deltas, and coastal ecosystems worldwide.',
  },
]

export function Rivers() {
  return (
    <CinematicSection id="rivers" className="section-padding relative" parallax>
      {/* Water ripple decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-sky-blue/5 animate-ripple" />
        <div className="absolute inset-4 rounded-full border border-sky-blue/5 animate-ripple" style={{ animationDelay: '0.5s' }} />
        <div className="absolute inset-8 rounded-full border border-sky-blue/5 animate-ripple" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Split screen layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <div className="order-2 lg:order-1">
            <span className="cinematic-reveal text-xs font-inter text-sky-blue uppercase tracking-[0.3em] mb-4 block">
              Explore · Rivers & Waterfalls
            </span>
            <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              The Flowing
              <br />
              <span className="text-gradient">Lifeblood</span> of Earth
            </h2>
            <p className="cinematic-reveal font-inter text-white/50 text-base leading-relaxed mb-10">
              From thundering waterfalls to gentle streams, water shapes our landscapes
              and sustains all life. Rivers have carved grand canyons, nourished ancient
              civilizations, and continue to be the arteries of our living planet.
            </p>

            {/* Info cards */}
            <div className="space-y-4">
              {riverFacts.map((fact, i) => (
                <div key={i} className="cinematic-reveal">
                  <GlowingEffect glowColor="rgba(76, 201, 240, 0.1)">
                    <div className="glass-card !p-5 !rounded-2xl flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-sky-blue/10 flex items-center justify-center text-sky-blue flex-shrink-0">
                        {fact.icon}
                      </div>
                      <div>
                        <h4 className="font-outfit text-sm font-semibold text-white mb-1">{fact.title}</h4>
                        <p className="font-inter text-xs text-white/40 leading-relaxed">{fact.text}</p>
                      </div>
                    </div>
                  </GlowingEffect>
                </div>
              ))}
            </div>
          </div>

          {/* Image side */}
          <div className="cinematic-reveal order-1 lg:order-2 relative">
            <div className="relative rounded-3xl overflow-hidden group">
              <img
                src="/images/waterfall.png"
                alt="Majestic turquoise waterfall cascading into a crystal clear pool"
                className="w-full h-[500px] md:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/50 via-transparent to-transparent" />

              {/* Floating mist effect */}
              <div className="absolute bottom-0 left-0 right-0 h-[30%]">
                <div className="absolute bottom-0 w-full h-full bg-white/[0.02] blur-2xl animate-float" />
              </div>
            </div>

            {/* Stat overlay */}
            <div className="absolute -bottom-6 -left-6 glass-card !p-5 !rounded-2xl z-10">
              <div className="flex items-center gap-3">
                <Anchor className="w-8 h-8 text-sky-blue" />
                <div>
                  <div className="font-outfit text-xl font-bold text-gradient">2.5M+</div>
                  <div className="text-xs text-white/40">Km of rivers worldwide</div>
                </div>
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-sky-blue/8 rounded-full blur-[80px] pointer-events-none" />
          </div>
        </div>
      </div>
    </CinematicSection>
  )
}
