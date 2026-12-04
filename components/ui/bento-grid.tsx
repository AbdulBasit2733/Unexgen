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
        'mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3',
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
    <article
      className={cn(
        'group/bento flex flex-col rounded-lg border border-border bg-card transition-shadow hover:shadow-lg',
        className,
      )}
    >
      {header}
      <div className="product-copy">
        {icon}
        <div className="mb-2 text-foreground">{title}</div>
        <div className="text-muted-foreground">{description}</div>
      </div>
    </article>
  )
}
