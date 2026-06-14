import React from 'react'
import { motion } from 'framer-motion'
import { Mountain, Thermometer, Compass, TrendingUp } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'
import { GlowingEffect } from '@/components/ui/glowing-effect'

const mountainCards = [
  {
    icon: <Mountain className="w-6 h-6" />,
    title: 'Himalayan Peaks',
    description: 'Home to 14 peaks over 8,000m, the Himalayas span 2,400 km across five nations.',
    stat: '8,849m',
    statLabel: 'Highest Point',
  },
  {
    icon: <Thermometer className="w-6 h-6" />,
    title: 'Alpine Ecosystems',
    description: 'Mountain ecosystems host 25% of terrestrial biodiversity and supply water to billions.',
    stat: '25%',
    statLabel: 'Biodiversity',
  },
  {
    icon: <Compass className="w-6 h-6" />,
    title: 'Glacial Formations',
    description: 'Mountain glaciers store 69% of the world\'s fresh water, feeding rivers across continents.',
    stat: '69%',
    statLabel: 'Freshwater',
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: 'Volcanic Origins',
    description: 'Many mountain ranges were formed by tectonic collisions spanning millions of years.',
    stat: '1,500+',
    statLabel: 'Active Volcanoes',
  },
]

export function Mountains() {
  return (
    <CinematicSection id="mountains" className="relative min-h-screen" parallax>
      {/* Layered mountain parallax background */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/mountain.png"
          alt="Majestic mountain landscape"
          className="absolute inset-0 w-full h-full object-cover parallax-layer"
          data-speed="50"
          loading="lazy"
        />
        {/* Mist layers */}
        <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-[1]" />
        <div className="absolute top-[30%] left-0 right-0 h-[30%] bg-white/[0.02] blur-3xl z-[1] parallax-layer" data-speed="20" />
        
        {/* Cloud / mist effects */}
        <div className="absolute top-[20%] left-[-10%] w-[60%] h-[100px] bg-white/[0.03] rounded-full blur-[60px] animate-cloud-drift z-[1]" style={{ animationDuration: '45s' }} />
        <div className="absolute top-[35%] right-[-10%] w-[50%] h-[80px] bg-white/[0.02] rounded-full blur-[50px] animate-cloud-drift z-[1]" style={{ animationDuration: '60s', animationDelay: '15s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="text-center mb-20">
            <span className="cinematic-reveal text-xs font-inter text-sky-blue uppercase tracking-[0.3em] mb-4 block">
              Explore · Mountains
            </span>
            <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Peaks That Touch
              <br />
              <span className="text-gradient">The Sky</span>
            </h2>
            <p className="cinematic-reveal font-inter text-white/40 text-base max-w-2xl mx-auto leading-relaxed">
              Mountains cover 22% of the Earth's land surface and are home to
              some of the most spectacular landscapes and resilient ecosystems on the planet.
            </p>
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mountainCards.map((card, i) => (
              <div key={i} className="cinematic-reveal">
                <GlowingEffect glowColor="rgba(76, 201, 240, 0.12)">
                  <div className="glass-card p-6 h-full">
                    <div className="w-12 h-12 rounded-2xl bg-sky-blue/10 flex items-center justify-center text-sky-blue mb-5">
                      {card.icon}
                    </div>
                    <h3 className="font-outfit text-lg font-semibold text-white mb-3">{card.title}</h3>
                    <p className="font-inter text-sm text-white/40 leading-relaxed mb-6">{card.description}</p>
                    <div className="pt-4 border-t border-white/5">
                      <div className="font-outfit text-2xl font-bold text-gradient">{card.stat}</div>
                      <div className="text-xs text-white/30 mt-1">{card.statLabel}</div>
                    </div>
                  </div>
                </GlowingEffect>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CinematicSection>
  )
}
