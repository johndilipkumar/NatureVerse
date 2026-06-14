import React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-inter font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-emerald text-background hover:bg-accent-glow hover:shadow-[0_0_30px_rgba(124,255,178,0.3)]',
        outline:
          'border border-white/10 bg-transparent text-white hover:border-emerald/50 hover:bg-emerald/5',
        ghost:
          'bg-transparent text-white hover:bg-white/5',
        gradient:
          'bg-gradient-to-r from-emerald via-accent-glow to-sky-blue text-background font-semibold hover:shadow-[0_0_40px_rgba(124,255,178,0.4)] hover:scale-105',
        nature:
          'bg-forest-green/80 text-white border border-emerald/20 hover:bg-forest-green hover:border-emerald/40 hover:shadow-[0_0_20px_rgba(82,183,136,0.2)]',
      },
      size: {
        sm: 'h-9 px-5 text-sm',
        md: 'h-11 px-7 text-sm',
        lg: 'h-13 px-9 text-base',
        xl: 'h-15 px-12 text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, children, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  )
})

Button.displayName = 'Button'

export { Button, buttonVariants }
