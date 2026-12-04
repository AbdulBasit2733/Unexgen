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
  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 }

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 16]),
    springConfig,
  )
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -16]),
    springConfig,
  )
  return (
    <div ref={ref} className="parallax-wall">
      {rows.map((row, index) => (
        <div className="parallax-row" key={index}>
          {row.map((product) => (
            <ProductCard
              key={product.title}
              product={product}
              translate={
                reduced ? 0 : index === 0 ? translateX : translateXReverse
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
}: {
  product: {
    title: string
    link: string
    thumbnail: string
  }
  translate: MotionValue<number> | number
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      className="parallax-card"
    >
      <a href={product.link}>
        <img src={product.thumbnail} width="640" height="420" alt="" />
        <span>{product.title}</span>
      </a>
    </motion.div>
  )
}
