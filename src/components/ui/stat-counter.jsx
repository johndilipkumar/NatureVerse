import React, { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

export function StatCounter({ 
  end, 
  suffix = '', 
  prefix = '', 
  duration = 2000, 
  label, 
  icon,
  className 
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let startTime
    const startValue = 0

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * (end - startValue) + startValue))

      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [isInView, end, duration])

  return (
    <div ref={ref} className={cn('text-center', className)}>
      {icon && <div className="mb-4 text-emerald">{icon}</div>}
      <div className="font-outfit text-5xl md:text-6xl font-bold text-gradient mb-2">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      {label && (
        <p className="font-inter text-sm text-white/50 uppercase tracking-widest">{label}</p>
      )}
    </div>
  )
}
