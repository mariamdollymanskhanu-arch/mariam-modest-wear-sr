import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = 'h2',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">{eyebrow}</p>
      )}
      <Tag className="text-balance font-serif text-4xl font-medium leading-tight md:text-5xl">{title}</Tag>
      {description && <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  )
}
