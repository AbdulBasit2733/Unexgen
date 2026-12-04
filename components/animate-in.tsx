import type { ReactNode, CSSProperties, ElementType } from 'react'
// Legacy section wrappers render their content on the server, including without JavaScript.
export function AnimateIn({
  children,
  className,
  as: Tag = 'div',
  style,
  asChild,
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
  return asChild ? (
    <>{children}</>
  ) : (
    <Tag className={className} style={style}>
      {children}
    </Tag>
  )
}
