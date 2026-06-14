import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'

const galleryImages = [
  { src: '/images/forest.png', alt: 'Ancient Forest', category: 'Forests', span: 'row-span-2' },
  { src: '/images/mountain.png', alt: 'Mountain Peaks', category: 'Mountains', span: '' },
  { src: '/images/aurora.png', alt: 'Northern Lights', category: 'Phenomena', span: '' },
  { src: '/images/tiger.png', alt: 'Bengal Tiger', category: 'Wildlife', span: 'row-span-2' },
  { src: '/images/coral.png', alt: 'Coral Reef', category: 'Ocean', span: '' },
  { src: '/images/waterfall.png', alt: 'Waterfall', category: 'Rivers', span: '' },
  { src: '/images/eagle.png', alt: 'Bald Eagle', category: 'Wildlife', span: '' },
  { src: '/images/desert.png', alt: 'Desert Dunes', category: 'Landscapes', span: '' },
  { src: '/images/rainforest.png', alt: 'Tropical Rainforest', category: 'Forests', span: '' },
]

export function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <CinematicSection id="gallery" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="cinematic-reveal text-xs font-inter text-emerald uppercase tracking-[0.3em] mb-4 block">
            Gallery
          </span>
          <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Nature In
            <br />
            <span className="text-gradient">Full Glory</span>
          </h2>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="cinematic-reveal break-inside-avoid group cursor-pointer relative rounded-2xl overflow-hidden"
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#050505]/0 group-hover:bg-[#050505]/40 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center gap-2">
                  <ZoomIn className="w-8 h-8 text-white" />
                  <span className="font-outfit text-sm font-medium text-white">{img.alt}</span>
                  <span className="text-xs text-white/50">{img.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-xl flex items-center justify-center p-6 cursor-pointer"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center text-white/60 hover:text-white transition-colors z-10"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
              <p className="font-outfit text-lg font-semibold text-white">{lightbox.alt}</p>
              <p className="text-sm text-white/40">{lightbox.category}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </CinematicSection>
  )
}
