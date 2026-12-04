'use client'

import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

import { useState } from 'react'

type Testimonial = {
  quote: string
  name: string
  designation: string
  src: string
}
export const AnimatedTestimonials = ({
  testimonials,
}: {
  testimonials: Testimonial[]
}) => {
  const [active, setActive] = useState(0)

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const isActive = (index: number) => {
    return index === active
  }

  const reduced = useReducedMotion()
  return (
    <div className="mx-auto max-w-sm px-4 py-20 font-sans antialiased md:max-w-4xl md:px-8 lg:px-12">
      <div className="relative grid grid-cols-1 gap-8 md:gap-16 md:grid-cols-2">
        <div>
          <div className="relative h-48 md:h-64 w-full">
            <AnimatePresence initial={false}>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    z: -100,
                    rotate: index % 2 ? 5 : -5,
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.7,
                    scale: isActive(index) ? 1 : 0.95,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : index % 2 ? 5 : -5,
                    zIndex: isActive(index)
                      ? 40
                      : testimonials.length + 2 - index,
                    y: isActive(index) && !reduced ? [0, -24, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 100,
                    rotate: index % 2 ? 5 : -5,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.4,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 origin-bottom"
                >
                  <img
                    src={testimonial.src}
                    alt={isActive(index) ? testimonial.name + ' logo' : ''}
                    width={500}
                    height={500}
                    draggable={false}
                    className="h-full w-full rounded-lg border border-border bg-card p-8 object-contain object-center"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div
          className="flex flex-col justify-between py-4 text-left"
          aria-live="polite"
          aria-atomic="true"
        >
          <motion.div
            key={active}
            initial={false}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: -20,
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
              ease: 'easeInOut',
            }}
          >
            <h3 className="text-2xl font-bold text-foreground">
              {testimonials[active].name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {testimonials[active].designation}
            </p>
            <blockquote className="my-5">
              {testimonials[active].quote}
            </blockquote>
          </motion.div>
          <div className="flex gap-4 pt-12 md:pt-0">
            <button
              aria-label="Previous testimonial"
              onClick={handlePrev}
              className="group/button flex h-11 w-11 items-center justify-center rounded-full bg-brand"
            >
              <IconArrowLeft className="h-5 w-5 text-background transition-transform duration-300 group-hover/button:rotate-12 dark:text-neutral-400" />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={handleNext}
              className="group/button flex h-11 w-11 items-center justify-center rounded-full bg-brand"
            >
              <IconArrowRight className="h-5 w-5 text-background transition-transform duration-300 group-hover/button:-rotate-12 dark:text-neutral-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
