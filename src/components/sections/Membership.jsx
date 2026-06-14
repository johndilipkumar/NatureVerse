import React from 'react'
import { motion } from 'framer-motion'
import { Check, Sparkles, Camera, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CinematicSection } from '@/components/ui/cinematic-section'
import { GlowingEffect } from '@/components/ui/glowing-effect'

const plans = [
  {
    name: 'Explorer',
    icon: <Sparkles className="w-6 h-6" />,
    price: 'Free',
    period: '',
    description: 'Begin your journey into the natural world.',
    features: [
      'Access to curated nature content',
      'Weekly ecosystem updates',
      'Community forum access',
      'Basic wildlife tracker',
      'Monthly newsletter',
    ],
    highlight: false,
    cta: 'Start Free',
    variant: 'outline',
  },
  {
    name: 'Photographer',
    icon: <Camera className="w-6 h-6" />,
    price: '$29',
    period: '/month',
    description: 'For passionate nature photographers and storytellers.',
    features: [
      'Everything in Explorer',
      '4K nature photography library',
      'Exclusive location guides',
      'Photo submission & features',
      'Advanced wildlife tracking',
      'Priority community support',
    ],
    highlight: true,
    cta: 'Get Started',
    variant: 'gradient',
  },
  {
    name: 'Conservation Partner',
    icon: <Shield className="w-6 h-6" />,
    price: '$99',
    period: '/month',
    description: 'Directly fund conservation and make lasting impact.',
    features: [
      'Everything in Photographer',
      'Named conservation projects',
      'Impact reports & analytics',
      'Virtual field trips',
      'Expert consultations',
      'Annual partner retreat',
    ],
    highlight: false,
    cta: 'Join as Partner',
    variant: 'outline',
  },
]

export function Membership() {
  return (
    <CinematicSection className="section-padding relative">
      {/* Large emerald glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[600px] h-[600px] bg-emerald/[0.06] rounded-full blur-[150px]" />
      </div>
      <div className="absolute top-1/3 right-1/4 pointer-events-none">
        <div className="w-[300px] h-[300px] bg-sky-blue/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="cinematic-reveal text-xs font-inter text-emerald uppercase tracking-[0.3em] mb-4 block">
            Membership
          </span>
          <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Become Part Of
            <br />
            <span className="text-gradient">The Movement</span>
          </h2>
          <p className="cinematic-reveal font-inter text-white/40 text-base max-w-xl mx-auto">
            Choose the plan that matches your passion for nature conservation.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className={`cinematic-reveal relative ${plan.highlight ? 'md:-mt-4 md:mb-[-16px]' : ''}`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-emerald to-accent-glow text-background text-xs font-inter font-semibold z-20">
                  Most Popular
                </div>
              )}
              <GlowingEffect glowColor={plan.highlight ? 'rgba(124, 255, 178, 0.2)' : 'rgba(255,255,255,0.05)'}>
                <div className={`glass-card p-8 h-full flex flex-col ${
                  plan.highlight ? '!border-emerald/20 !bg-white/[0.04]' : ''
                }`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      plan.highlight ? 'bg-emerald/20 text-emerald' : 'bg-white/5 text-white/50'
                    }`}>
                      {plan.icon}
                    </div>
                    <span className="font-outfit text-lg font-semibold text-white">{plan.name}</span>
                  </div>

                  <div className="mb-4">
                    <span className="font-outfit text-4xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-sm text-white/30">{plan.period}</span>}
                  </div>
                  <p className="font-inter text-sm text-white/40 mb-8">{plan.description}</p>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feat, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.highlight ? 'text-emerald' : 'text-white/20'
                        }`} />
                        <span className="font-inter text-sm text-white/50">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Button variant={plan.variant} size="lg" className="w-full">
                    {plan.cta}
                  </Button>
                </div>
              </GlowingEffect>
            </motion.div>
          ))}
        </div>
      </div>
    </CinematicSection>
  )
}
