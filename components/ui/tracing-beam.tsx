'use client'
import React, { useEffect, useRef, useState } from 'react'
import { motion, useTransform, useScroll, useSpring } from 'motion/react'
import { cn } from '@/lib/utils'

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  })

  const contentRef = useRef<HTMLDivElement>(null)
  const [svgHeight, setSvgHeight] = useState(0)

  useEffect(() => {
    const node = contentRef.current
    if (!node) return
    const update = () => setSvgHeight(node.offsetHeight)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.85], [40, Math.max(svgHeight, 120)]),
    {
      stiffness: 420,
      damping: 85,
    },
  )
  const y2 = useSpring(
    useTransform(
      scrollYProgress,
      [0, 1],
      [40, Math.max(svgHeight - 160, 60)],
    ),
    {
      stiffness: 420,
      damping: 85,
    },
  )

  return (
    <motion.div
      ref={ref}
      className={cn('relative mx-auto h-full w-full', className)}
    >
      <div
        aria-hidden="true"
        className="absolute top-3 -left-6 motion-reduce:hidden max-sm:hidden"
      >
        <motion.div
          transition={{ duration: 0.2 }}
          style={{ boxShadow: 'var(--shadow-sm)' }}
          className="ml-[19px] flex h-4 w-4 items-center justify-center rounded-full border border-border bg-card"
        >
          <span className="h-2 w-2 rounded-full bg-primary" />
        </motion.div>
        {svgHeight > 0 && (
          <svg
            viewBox={`0 0 20 ${svgHeight}`}
            width="20"
            height={svgHeight}
            className="ml-2 block"
            aria-hidden="true"
          >
            <motion.path
              d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
              fill="none"
              stroke="var(--brand)"
              strokeOpacity="0.16"
            />
            <motion.path
              d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
              fill="none"
              stroke="url(#tracing-beam-gradient)"
              strokeWidth="1.75"
              className="motion-reduce:hidden"
            />
            <defs>
              <motion.linearGradient
                id="tracing-beam-gradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={y1}
                y2={y2}
              >
                <stop stopColor="var(--brand)" stopOpacity="0" />
                <stop stopColor="var(--brand)" />
                <stop offset="0.45" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
              </motion.linearGradient>
            </defs>
          </svg>
        )}
      </div>
      <div ref={contentRef}>{children}</div>
    </motion.div>
  )
}
