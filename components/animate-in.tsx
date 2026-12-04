'use client'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode, CSSProperties, ElementType } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

// Progressive reveal. SSR and first hydration render at rest (no transform, no opacity change),
// so static HTML is identical with or without JavaScript and under reduced motion.
export function AnimateIn({
  children,
  className,
  as: Tag = 'div',
  style,
  asChild,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  as?: ElementType
  style?: CSSProperties
  asChild?: boolean
  animation?: string
  delay?: number
  threshold?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' })
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (asChild) return <>{children}</>
  if (Tag !== 'div') {
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    )
  }

  const armed = mounted && !reduced && !inView

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={{ y: armed ? 14 : 0 }}
      transition={{
        duration: 0.42,
        delay: armed ? 0 : Math.min(delay / 1000, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
