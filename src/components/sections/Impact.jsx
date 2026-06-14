import React from 'react'
import { TreePine, PawPrint, Globe2, Users } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'
import { StatCounter } from '@/components/ui/stat-counter'
import { GlowingEffect } from '@/components/ui/glowing-effect'

const stats = [
  { icon: <TreePine className="w-8 h-8" />, end: 12500, suffix: '+', label: 'Protected Forests', color: 'emerald' },
  { icon: <PawPrint className="w-8 h-8" />, end: 8400, suffix: '+', label: 'Species Conserved', color: 'accent-glow' },
  { icon: <Globe2 className="w-8 h-8" />, end: 320, suffix: '+', label: 'Global Projects', color: 'sky-blue' },
  { icon: <Users className="w-8 h-8" />, end: 2100000, suffix: '+', label: 'Volunteers', color: 'warm-beige' },
]

const progressBars = [
  { label: 'Forest Restoration', progress: 78, color: 'bg-emerald' },
  { label: 'Ocean Cleanup', progress: 62, color: 'bg-sky-blue' },
  { label: 'Wildlife Protection', progress: 85, color: 'bg-accent-glow' },
  { label: 'Carbon Reduction', progress: 54, color: 'bg-amber-400' },
]

export function Impact() {
  return (
    <CinematicSection id="impact" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-sky-blue/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="cinematic-reveal text-xs font-inter text-emerald uppercase tracking-[0.3em] mb-4 block">
            Our Impact
          </span>
          <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Making A Real
            <br />
            <span className="text-gradient">Difference</span>
          </h2>
          <p className="cinematic-reveal font-inter text-white/40 text-base max-w-2xl mx-auto">
            Together with our global community, we've achieved remarkable milestones
            in conservation and environmental protection.
          </p>
        </div>

        {/* Stat Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, i) => (
            <div key={i} className="cinematic-reveal">
              <GlowingEffect>
                <div className="glass-card p-8 text-center">
                  <StatCounter
                    end={stat.end}
                    suffix={stat.suffix}
                    label={stat.label}
                    icon={stat.icon}
                  />
                </div>
              </GlowingEffect>
            </div>
          ))}
        </div>

        {/* Progress Bars */}
        <div className="max-w-3xl mx-auto">
          <h3 className="cinematic-reveal font-outfit text-2xl font-semibold text-white mb-8 text-center">
            Conservation Progress
          </h3>
          <div className="space-y-6">
            {progressBars.map((bar, i) => (
              <div key={i} className="cinematic-reveal">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-inter text-sm text-white/60">{bar.label}</span>
                  <span className="font-outfit text-sm font-semibold text-white">{bar.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${bar.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${bar.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CinematicSection>
  )
}
