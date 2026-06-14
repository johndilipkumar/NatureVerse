import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Explore', href: '#explore' },
  { label: 'Forests', href: '#forests' },
  { label: 'Wildlife', href: '#wildlife' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Impact', href: '#impact' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
        className={cn(
          'fixed top-4 left-1/2 -translate-x-1/2 z-50 w-auto rounded-2xl transition-all duration-500',
          scrolled
            ? 'glass-strong shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'bg-white/5 backdrop-blur-md'
        )}
      >
        <div className="flex items-center gap-1 px-4 py-2">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group flex-shrink-0 pr-3">
            <div className="relative">
              <Leaf className="w-6 h-6 text-emerald group-hover:text-accent-glow transition-colors duration-300" />
              <div className="absolute inset-0 bg-emerald/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-outfit text-lg font-bold tracking-tight">
              Nature<span className="text-gradient">Verse</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-sm font-inter text-white/60 hover:text-white rounded-xl hover:bg-white/5 transition-all duration-300 relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-emerald to-accent-glow group-hover:w-[60%] transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-white/60 hover:text-white transition-colors ml-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 pt-24 px-6 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 px-4 text-lg font-outfit font-medium text-white/80 hover:text-white hover:bg-white/5 rounded-xl transition-all border-b border-white/5"
                >
                  {link.label}
                </motion.a>
              ))}
              <Button variant="gradient" size="lg" className="mt-6">
                Join Nature
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
