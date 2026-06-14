import React, { useRef, useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

export function GlowingEffect({ children, className, glowColor = 'rgba(124, 255, 178, 0.15)', borderRadius = '20px' }) {
  const containerRef = useRef(null)
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setGlowPosition({ x, y })
  }, [])

  return (
    <div
      ref={containerRef}
      className={cn('relative group', className)}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ borderRadius }}
    >
      {/* Glow border */}
      <div
        className="absolute -inset-[1px] rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${glowPosition.x}% ${glowPosition.y}%, ${glowColor}, transparent 40%)`,
          borderRadius: 'inherit',
        }}
      />
      {/* Inner glow */}
      <div
        className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at ${glowPosition.x}% ${glowPosition.y}%, ${glowColor.replace('0.15', '0.05')}, transparent 40%)`,
          borderRadius: 'inherit',
        }}
      />
      {/* Glass reflection */}
      <div
        className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)`,
          borderRadius: 'inherit',
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
