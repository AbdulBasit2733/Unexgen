'use client'
import React from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  type MotionValue,
} from 'motion/react'

export const HeroParallax = ({
  products,
}: {
  products: {
    title: string
    link: string
    thumbnail: string
  }[]
}) => {
  const midpoint = Math.ceil(products.length / 2)
  const rows = [products.slice(0, midpoint), products.slice(midpoint)]
  const reduced = useReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const springConfig = { stiffness: 280, damping: 34 }

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 14]),
    springConfig,
  )
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -14]),
    springConfig,
  )

  return (
    <div ref={ref} className="parallax-wall">
      {rows.map((row, rowIndex) => (
        <div className="parallax-row" key={rowIndex}>
          {row.map((product, cardIndex) => (
            <ProductCard
              key={product.title}
              product={product}
              priority={rowIndex === 0 && cardIndex === 0}
              translate={
                reduced ? 0 : rowIndex === 0 ? translateX : translateXReverse
              }
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export const ProductCard = ({
  product,
  translate,
  priority = false,
}: {
  product: {
    title: string
    link: string
    thumbnail: string
  }
  translate: MotionValue<number> | number
  priority?: boolean
}) => {
  return (
    <motion.div
      style={{ x: translate }}
      className="parallax-card"
    >
      <a href={product.link}>
        <img
          src={product.thumbnail}
          width="640"
          height="420"
          alt={product.title + ' engineering photograph'}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
        <span>{product.title}</span>
      </a>
    </motion.div>
  )
}
