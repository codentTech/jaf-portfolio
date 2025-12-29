'use client'

import { HTMLAttributes, forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd'> {
  hover?: boolean
  cursorFollow?: boolean
  disableAnimation?: boolean
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = true, cursorFollow = false, disableAnimation = false, children, ...props }, ref) => {
    const cardClassName = cn(
      'relative rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden',
      hover && 'hover:shadow-xl hover:border-sky-500/50 dark:hover:border-cyan-500/50 transition-all duration-300',
      className
    )

    if (disableAnimation) {
      return (
        <div
          ref={ref}
          className={cardClassName}
          {...props}
        >
          {children}
        </div>
      )
    }

    // Extract animation-related props that conflict with Framer Motion
    const { onDrag, onDragStart, onDragEnd, onAnimationStart, onAnimationEnd, ...restProps } = props as any

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        whileHover={hover ? { y: -5 } : {}}
        className={cardClassName}
        {...(restProps as HTMLMotionProps<'div'>)}
      >
        {children}
      </motion.div>
    )
  }
)

Card.displayName = 'Card'

export default Card
