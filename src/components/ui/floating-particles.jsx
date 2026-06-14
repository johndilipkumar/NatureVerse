import React, { useRef, useEffect, useCallback } from 'react'

export function FloatingParticles({
  count = 50,
  type = 'dust', // 'dust' | 'leaves' | 'fireflies'
  color = 'rgba(124, 255, 178, 0.3)',
  speed = 1,
  className = '',
}) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animRef = useRef(null)

  const initParticles = useCallback((canvas) => {
    const particles = []
    for (let i = 0; i < count; i++) {
      const p = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: type === 'leaves' ? Math.random() * 6 + 3 : Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * speed * 0.5,
        speedY: type === 'leaves' 
          ? Math.random() * speed * 0.8 + 0.2
          : (Math.random() - 0.5) * speed * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 2,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.02 + 0.01,
      }

      if (type === 'fireflies') {
        p.pulseSpeed = Math.random() * 0.03 + 0.01
        p.pulsePhase = Math.random() * Math.PI * 2
      }

      particles.push(p)
    }
    return particles
  }, [count, type, speed])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      particlesRef.current = initParticles(canvas)
    }

    resize()
    window.addEventListener('resize', resize)

    const animate = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((p) => {
        p.wobble += p.wobbleSpeed
        p.x += p.speedX + Math.sin(p.wobble) * 0.3
        p.y += p.speedY
        p.rotation += p.rotationSpeed

        // Wrap around
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w }
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        if (p.x > w + 10) p.x = -10
        if (p.x < -10) p.x = w + 10

        let currentOpacity = p.opacity
        if (type === 'fireflies') {
          p.pulsePhase += p.pulseSpeed
          currentOpacity = p.opacity * (0.3 + 0.7 * Math.abs(Math.sin(p.pulsePhase)))
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rotation * Math.PI) / 180)
        ctx.globalAlpha = currentOpacity

        if (type === 'leaves') {
          ctx.fillStyle = Math.random() > 0.5 ? '#2D6A4F' : '#52B788'
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2)
          ctx.fill()
        } else if (type === 'fireflies') {
          const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 3)
          gradient.addColorStop(0, 'rgba(124, 255, 178, 0.8)')
          gradient.addColorStop(0.5, 'rgba(124, 255, 178, 0.2)')
          gradient.addColorStop(1, 'transparent')
          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 3, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = '#7CFFB2'
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2)
          ctx.fill()
        } else {
          // dust
          ctx.fillStyle = color
          ctx.beginPath()
          ctx.arc(0, 0, p.size, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      })

      animRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [type, color, initParticles])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    />
  )
}
