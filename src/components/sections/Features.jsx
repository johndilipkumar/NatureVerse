import React from 'react'
import { motion } from 'framer-motion'
import { Leaf, Globe, Shield, Heart, TreePine, Sparkles } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'
import { GlowingEffect } from '@/components/ui/glowing-effect'

const features = [
  {
    icon: <Leaf className="w-7 h-7" />,
    title: 'Biodiversity',
    description: 'Protecting the incredible variety of life on Earth, from microscopic organisms to majestic whales.',
    span: 'col-span-1 md:col-span-2',
    height: 'min-h-[280px]',
    gradient: 'from-emerald/10 to-transparent',
  },
  {
    icon: <Globe className="w-7 h-7" />,
    title: 'Natural Wonders',
    description: 'Documenting and preserving the planet\'s most awe-inspiring natural phenomena and landscapes.',
    span: 'col-span-1',
    height: 'min-h-[280px]',
    gradient: 'from-sky-blue/10 to-transparent',
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: 'Climate Protection',
    description: 'Fighting climate change through conservation, reforestation, and sustainable practices.',
    span: 'col-span-1',
    height: 'min-h-[280px]',
    gradient: 'from-amber-500/10 to-transparent',
  },
  {
    icon: <Heart className="w-7 h-7" />,
    title: 'Wildlife Conservation',
    description: 'Safeguarding endangered species and their habitats across every continent and ocean.',
    span: 'col-span-1 md:col-span-2',
    height: 'min-h-[280px]',
    gradient: 'from-rose-500/10 to-transparent',
  },
  {
    icon: <TreePine className="w-7 h-7" />,
    title: 'Global Ecosystems',
    description: 'Understanding and protecting the interconnected web of life that sustains our planet.',
    span: 'col-span-1 md:col-span-2',
    height: 'min-h-[280px]',
    gradient: 'from-emerald/10 to-transparent',
  },
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: 'Sustainable Future',
    description: 'Building a world where humans and nature thrive together in harmony.',
    span: 'col-span-1',
    height: 'min-h-[280px]',
    gradient: 'from-violet-500/10 to-transparent',
  },
]

export function Features() {
  return (
    <CinematicSection id="explore" className="section-padding relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="cinematic-reveal text-xs font-inter text-emerald uppercase tracking-[0.3em] mb-4 block">
            What We Do
          </span>
          <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Protecting Our
            <br />
            <span className="text-gradient">Living Planet</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <div key={i} className={`cinematic-reveal ${feature.span}`}>
              <GlowingEffect>
                <div className={`glass-card p-8 ${feature.height} flex flex-col justify-between relative overflow-hidden group`}>
                  {/* Background gradient */}
                  <div className={`absolute top-0 right-0 w-[60%] h-[60%] bg-gradient-to-bl ${feature.gradient} rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-emerald mb-6 group-hover:bg-emerald/10 transition-colors duration-500">
                      {feature.icon}
                    </div>
                    <h3 className="font-outfit text-xl md:text-2xl font-semibold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="font-inter text-sm text-white/40 leading-relaxed max-w-md">
                      {feature.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6">
                    <span className="text-xs font-inter text-emerald/60 group-hover:text-emerald transition-colors cursor-pointer">
                      Learn more →
                    </span>
                  </div>
                </div>
              </GlowingEffect>
            </div>
          ))}
        </div>
      </div>
    </CinematicSection>
  )
}
