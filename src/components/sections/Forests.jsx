import React from 'react'
import { motion } from 'framer-motion'
import { TreePine, Droplets, Bug, Wind } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'
import { FloatingParticles } from '@/components/ui/floating-particles'

const stats = [
  { icon: <TreePine className="w-5 h-5" />, value: '3.04T', label: 'Trees on Earth' },
  { icon: <Bug className="w-5 h-5" />, value: '80%', label: 'Land biodiversity' },
  { icon: <Droplets className="w-5 h-5" />, value: '31%', label: 'Earth covered' },
  { icon: <Wind className="w-5 h-5" />, value: '2.6B', label: 'Tons CO₂ absorbed' },
]

export function Forests() {
  return (
    <CinematicSection id="forests" className="section-padding relative" parallax>
      {/* Floating leaves */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingParticles count={20} type="leaves" speed={0.5} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <div className="cinematic-reveal relative">
            <div className="relative rounded-3xl overflow-hidden group">
              <img
                src="/images/forest.png"
                alt="Ancient forest with sunlight filtering through canopy"
                className="w-full h-[500px] md:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent" />
              {/* Floating stats on image */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-3">
                {stats.map((stat, i) => (
                  <div key={i} className="glass-card !p-3 !rounded-xl flex items-center gap-2">
                    <span className="text-emerald">{stat.icon}</span>
                    <div>
                      <div className="font-outfit text-sm font-bold text-white">{stat.value}</div>
                      <div className="text-[10px] text-white/40">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Decorative glow */}
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-emerald/10 rounded-full blur-[80px] pointer-events-none" />
          </div>

          {/* Text side */}
          <div>
            <div className="cinematic-reveal">
              <span className="text-xs font-inter text-emerald uppercase tracking-[0.3em] mb-4 block">
                Explore · Forests
              </span>
            </div>
            <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              The World's
              <br />
              <span className="text-gradient">Ancient Forests</span>
            </h2>
            <p className="cinematic-reveal font-inter text-white/50 text-base md:text-lg leading-relaxed mb-8">
              Forests are the lungs of our planet, home to 80% of terrestrial biodiversity.
              These ancient ecosystems have stood for thousands of years, creating complex
              networks of life that sustain everything from the smallest insects to the
              largest mammals.
            </p>
            <p className="cinematic-reveal font-inter text-white/40 text-sm leading-relaxed mb-10">
              Every minute, the equivalent of 40 football fields of forest is destroyed.
              But there is hope — through conservation efforts and global awareness, we
              can protect these irreplaceable natural treasures for generations to come.
            </p>

            <div className="cinematic-reveal flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full glass text-xs font-inter text-white/50">
                🌿 Biodiversity Hotspot
              </span>
              <span className="px-4 py-2 rounded-full glass text-xs font-inter text-white/50">
                🌍 Carbon Sink
              </span>
              <span className="px-4 py-2 rounded-full glass text-xs font-inter text-white/50">
                💧 Water Cycle
              </span>
              <span className="px-4 py-2 rounded-full glass text-xs font-inter text-white/50">
                🦎 Habitat
              </span>
            </div>
          </div>
        </div>
      </div>
    </CinematicSection>
  )
}
