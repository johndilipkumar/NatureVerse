import React, { useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

export function CinematicSection({ 
  children, 
  className, 
  id,
  parallax = false, 
  blurReveal = true,
  fadeDirection = 'up' 
}) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    let gsapModule, ScrollTriggerModule

    const initGSAP = async () => {
      try {
        gsapModule = (await import('gsap')).default || (await import('gsap')).gsap
        const stMod = await import('gsap/ScrollTrigger')
        ScrollTriggerModule = stMod.ScrollTrigger || stMod.default
        gsapModule.registerPlugin(ScrollTriggerModule)

        const children = el.querySelectorAll('.cinematic-reveal')

        children.forEach((child, i) => {
          const fromVars = {
            opacity: 0,
            y: fadeDirection === 'up' ? 60 : fadeDirection === 'down' ? -60 : 0,
            x: fadeDirection === 'left' ? 60 : fadeDirection === 'right' ? -60 : 0,
            filter: blurReveal ? 'blur(10px)' : 'blur(0px)',
          }

          gsapModule.fromTo(child, fromVars, {
            opacity: 1,
            y: 0,
            x: 0,
            filter: 'blur(0px)',
            duration: 1,
            delay: i * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: child,
              start: 'top 85%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          })
        })

        if (parallax) {
          const layers = el.querySelectorAll('.parallax-layer')
          layers.forEach((layer, i) => {
            const speed = layer.dataset.speed || (i + 1) * 30
            gsapModule.to(layer, {
              y: -speed,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            })
          })
        }
      } catch (err) {
        // GSAP not available - graceful fallback
        el.querySelectorAll('.cinematic-reveal').forEach(child => {
          child.style.opacity = '1'
          child.style.filter = 'none'
        })
      }
    }

    initGSAP()

    return () => {
      if (ScrollTriggerModule) {
        ScrollTriggerModule.getAll().forEach(st => {
          if (st.trigger && el.contains(st.trigger)) {
            st.kill()
          }
        })
      }
    }
  }, [parallax, blurReveal, fadeDirection])

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn('relative overflow-hidden', className)}
    >
      {children}
    </section>
  )
}
