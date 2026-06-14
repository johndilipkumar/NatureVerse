import React, { useState } from 'react'
import { Leaf, ArrowRight, Globe, MessageCircle, Camera, Video, Code } from 'lucide-react'

const footerLinks = {
  Explore: ['Forests', 'Mountains', 'Rivers', 'Oceans', 'Deserts', 'Arctic'],
  Resources: ['Research', 'Education', 'Documentation', 'API Access', 'Blog', 'Press Kit'],
  Conservation: ['Projects', 'Partnerships', 'Volunteer', 'Donate', 'Impact Report', 'Careers'],
  Social: [
    { label: 'Twitter', icon: <MessageCircle className="w-4 h-4" /> },
    { label: 'Instagram', icon: <Camera className="w-4 h-4" /> },
    { label: 'YouTube', icon: <Video className="w-4 h-4" /> },
    { label: 'GitHub', icon: <Code className="w-4 h-4" /> },
  ],
}

export function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="relative border-t border-white/[0.04]">
      {/* Glass background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-7 h-7 text-emerald" />
              <span className="font-outfit text-xl font-bold tracking-tight">
                Nature<span className="text-gradient">Verse</span>
              </span>
            </div>
            <p className="font-inter text-sm text-white/40 leading-relaxed mb-8 max-w-sm">
              Connecting humanity with the natural world through immersive storytelling
              and conservation action.
            </p>

            {/* Newsletter */}
            <div>
              <p className="font-inter text-sm text-white/60 mb-3">Stay connected with nature</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-grow px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-inter placeholder:text-white/20 focus:outline-none focus:border-emerald/40 transition-colors"
                />
                <button className="px-4 py-3 rounded-xl bg-emerald text-background hover:bg-accent-glow transition-colors flex items-center gap-1 font-inter text-sm font-medium cursor-pointer">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-outfit text-sm font-semibold text-white mb-6 uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link, i) => {
                  const isObject = typeof link === 'object'
                  return (
                    <li key={i}>
                      <a
                        href="#"
                        className="font-inter text-sm text-white/30 hover:text-white/70 transition-colors flex items-center gap-2"
                      >
                        {isObject && link.icon}
                        {isObject ? link.label : link}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.04] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs text-white/20">
            © 2026 NatureVerse. All rights reserved. Made with 💚 for our planet.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-inter text-xs text-white/20 hover:text-white/50 transition-colors">
              Privacy
            </a>
            <a href="#" className="font-inter text-xs text-white/20 hover:text-white/50 transition-colors">
              Terms
            </a>
            <a href="#" className="font-inter text-xs text-white/20 hover:text-white/50 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
