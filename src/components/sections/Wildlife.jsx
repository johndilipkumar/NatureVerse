import React, { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Eye, MapPin, Heart } from 'lucide-react'
import { CinematicSection } from '@/components/ui/cinematic-section'

const animals = [
  {
    name: 'Bengal Tiger',
    image: '/images/tiger.png',
    location: 'South Asia',
    status: 'Endangered',
    population: '~4,500',
    description: 'The largest of all wild cats, Bengal tigers are powerful apex predators found in dense forests and mangrove swamps.',
  },
  {
    name: 'Bald Eagle',
    image: '/images/eagle.png',
    location: 'North America',
    status: 'Least Concern',
    population: '~316,000',
    description: 'A symbol of freedom and power, bald eagles soar over mountains and coastlines with wingspans reaching 2.3 meters.',
  },
  {
    name: 'Humpback Whale',
    image: '/images/whale.png',
    location: 'Global Oceans',
    status: 'Least Concern',
    population: '~80,000',
    description: 'These gentle giants travel up to 16,000 km annually, singing complex songs that echo across ocean basins.',
  },
  {
    name: 'Arctic Wolf',
    image: '/images/wolf.png',
    location: 'Arctic Regions',
    status: 'Least Concern',
    population: '~200,000',
    description: 'Surviving in temperatures as low as -53°C, Arctic wolves are masters of one of Earth\'s harshest environments.',
  },
]

function WildlifeCard({ animal, index }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -15, y: x * 15 })
  }, [])

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setIsHovered(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true, margin: '-50px' }}
      className="cinematic-reveal perspective-1000"
    >
      <div
        ref={cardRef}
        className="relative rounded-3xl overflow-hidden cursor-pointer preserve-3d group"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={animal.image}
          alt={animal.name}
          className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />

        {/* Status badge */}
        <div className="absolute top-4 right-4 glass-card !p-2 !px-3 !rounded-full flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${
            animal.status === 'Endangered' ? 'bg-red-400' : 'bg-emerald'
          }`} />
          <span className="text-[10px] font-inter text-white/60">{animal.status}</span>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-3 h-3 text-emerald" />
            <span className="text-xs font-inter text-white/40">{animal.location}</span>
          </div>
          <h3 className="font-outfit text-2xl font-bold text-white mb-2">{animal.name}</h3>
          
          <p className={`font-inter text-sm text-white/40 leading-relaxed transition-all duration-500 ${
            isHovered ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
          } overflow-hidden`}>
            {animal.description}
          </p>

          <div className={`flex items-center justify-between pt-3 mt-3 border-t border-white/5 transition-all duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <div>
              <div className="text-xs text-white/30">Population</div>
              <div className="font-outfit text-sm font-semibold text-gradient">{animal.population}</div>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/40 hover:text-emerald transition-colors">
                <Eye className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/40 hover:text-red-400 transition-colors">
                <Heart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Glow on hover */}
        <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} style={{
          boxShadow: 'inset 0 0 60px rgba(124, 255, 178, 0.05)',
        }} />
      </div>
    </motion.div>
  )
}

export function Wildlife() {
  return (
    <CinematicSection id="wildlife" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="cinematic-reveal text-xs font-inter text-accent-glow uppercase tracking-[0.3em] mb-4 block">
            Explore · Wildlife
          </span>
          <h2 className="cinematic-reveal font-outfit text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Earth's Most
            <br />
            <span className="text-gradient">Magnificent</span> Creatures
          </h2>
          <p className="cinematic-reveal font-inter text-white/40 text-base max-w-2xl mx-auto">
            From the deepest oceans to the highest peaks, wildlife showcases nature's
            incredible diversity and the delicate balance of our ecosystems.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {animals.map((animal, i) => (
            <WildlifeCard key={animal.name} animal={animal} index={i} />
          ))}
        </div>
      </div>
    </CinematicSection>
  )
}
