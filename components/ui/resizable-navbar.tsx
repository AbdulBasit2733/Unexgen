'use client'
import { cn } from '@/lib/utils'
import {
  motion,
  AnimatePresence,
  useScroll,
  useReducedMotion,
  useMotionValueEvent,
} from 'motion/react'
import React, { useRef, useState } from 'react'

interface NavbarProps {
  children: React.ReactNode
  className?: string
}

interface NavBodyProps {
  children: React.ReactNode
  className?: string
  visible?: boolean
}

interface NavItemsProps {
  items: {
    name: string
    link: string
  }[]
  className?: string
  onItemClick?: () => void
}

interface MobileNavProps {
  children: React.ReactNode
  className?: string
  visible?: boolean
}

interface MobileNavHeaderProps {
  children: React.ReactNode
  className?: string
}

interface MobileNavMenuProps {
  children: React.ReactNode
  className?: string
  isOpen: boolean
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const ref = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState<boolean>(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (!reduced && latest > 48) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  })

  return (
    <header
      ref={ref}
      data-scrolled={visible ? 'true' : undefined}
      className={cn(
        'sticky inset-x-0 top-0 z-40 w-full transition-shadow duration-200',
        visible && 'shadow-[var(--shadow-nav)]',
        className,
      )}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </header>
  )
}

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <div
      className={cn(
        'wrap relative z-50 hidden min-h-[72px] flex-row items-center justify-between gap-6 py-2 lg:flex',
        visible && 'backdrop-blur-md',
        className,
      )}
    >
      {children}
    </div>
  )
}

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null)
  const reduced = useReducedMotion()

  return (
    <div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        'flex flex-row items-center justify-center gap-1 text-sm font-medium',
        className,
      )}
    >
      {items.map((item, idx) => (
        <a
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-background whitespace-nowrap"
          key={`link-${idx}`}
          href={item.link}
        >
          {hovered === idx && reduced && (
            <span
              aria-hidden="true"
              className="absolute inset-0 h-full w-full rounded-full bg-background/12"
            />
          )}
          {hovered === idx && !reduced && (
            <motion.span
              layoutId="nav-hovered"
              aria-hidden="true"
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute inset-0 h-full w-full rounded-full bg-background/12"
            />
          )}
          <span className="relative z-10">{item.name}</span>
        </a>
      ))}
    </div>
  )
}

export const MobileNav = ({ children, className }: MobileNavProps) => {
  return (
    <div
      className={cn(
        'wrap relative z-50 flex min-h-[64px] flex-col items-center justify-center py-2 lg:hidden',
        className,
      )}
    >
      {children}
    </div>
  )
}

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        'flex w-full flex-row items-center justify-between gap-2',
        className,
      )}
    >
      {children}
    </div>
  )
}

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
}: MobileNavMenuProps) => {
  const reduced = useReducedMotion()
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          initial={reduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduced ? 0 : 0.18, ease: 'easeOut' }}
          className={cn(
            'mt-2 flex w-full flex-col items-stretch justify-start gap-1 rounded-lg border border-[var(--border-on-dark)] bg-brand p-3 shadow-[var(--shadow-nav)]',
            className,
          )}
        >
          {children}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
