import { cn } from '@/lib/utils'

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-5 md:grid-cols-12',
        className,
      )}
    >
      {children}
    </div>
  )
}

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string
  title?: string | React.ReactNode
  description?: string | React.ReactNode
  header?: React.ReactNode
  icon?: React.ReactNode
}) => {
  return (
    <article className={cn('group/bento product', className)}>
      {header}
      <div className="product-copy">
        {icon}
        <div className="text-foreground">{title}</div>
        <div className="flex flex-1 flex-col justify-between gap-3 text-muted-foreground">
          {description}
        </div>
      </div>
    </article>
  )
}
