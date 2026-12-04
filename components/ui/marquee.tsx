import type { CSSProperties, ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
  vertical?: boolean
  repeat?: number
  paused?: boolean
  duration?: string
  children: ReactNode
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  vertical = false,
  repeat = 4,
  paused = false,
  duration,
  style,
  children,
  ...props
}: MarqueeProps) {
  const customStyle = duration
    ? ({ ...style, '--marquee-duration': duration } as CSSProperties)
    : style

  return (
    <div
      {...props}
      style={customStyle}
      data-paused={paused ? 'true' : undefined}
      data-pause-on-hover={pauseOnHover ? 'true' : undefined}
      data-reverse={reverse ? 'true' : undefined}
      data-vertical={vertical ? 'true' : undefined}
      className={cn('marquee-viewport', className)}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          inert={i > 0 ? true : undefined}
          className={cn('marquee-track', i > 0 && 'marquee-clone')}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
