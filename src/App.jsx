import React from 'react'
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Partners } from '@/components/sections/Partners'
import { Forests } from '@/components/sections/Forests'
import { Mountains } from '@/components/sections/Mountains'
import { Rivers } from '@/components/sections/Rivers'
import { Wildlife } from '@/components/sections/Wildlife'
import { Features } from '@/components/sections/Features'
import { Impact } from '@/components/sections/Impact'
import { Gallery } from '@/components/sections/Gallery'
import { Testimonials } from '@/components/sections/Testimonials'
import { Membership } from '@/components/sections/Membership'
import { CTA } from '@/components/sections/CTA'
import { Footer } from '@/components/sections/Footer'

function App() {
  return (
    <div className="bg-[#050505] text-white min-h-screen overflow-x-hidden">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <main>
        <Hero />
        <Partners />
        <Forests />
        <Mountains />
        <Rivers />
        <Wildlife />
        <Features />
        <Impact />
        <Gallery />
        <Testimonials />
        <Membership />
        <CTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
