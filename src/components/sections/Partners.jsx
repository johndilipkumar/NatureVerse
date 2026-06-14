import React from 'react'
import { CinematicSection } from '@/components/ui/cinematic-section'

const partners = [
  'WWF',
  'National Geographic',
  'Greenpeace',
  'UN Environment',
  'Conservation International',
  'World Wildlife Fund',
]

function PartnerLogo({ name }) {
  return (
    <div className="flex-shrink-0 px-8 md:px-12 group cursor-default">
      <div className="relative">
        <span className="font-outfit text-lg md:text-xl font-semibold text-white/15 group-hover:text-white/40 transition-all duration-500 whitespace-nowrap">
          {name}
        </span>
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl bg-emerald/10 rounded-full" />
      </div>
    </div>
  )
}

export function Partners() {
  const doubled = [...partners, ...partners]

  return (
    <CinematicSection className="py-16 border-y border-white/[0.03] relative">
      <div className="cinematic-reveal">
        <p className="text-center text-xs font-inter text-white/20 uppercase tracking-[0.3em] mb-10">
          Trusted by global conservation leaders
        </p>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee">
          {doubled.map((name, i) => (
            <PartnerLogo key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>
    </CinematicSection>
  )
}
