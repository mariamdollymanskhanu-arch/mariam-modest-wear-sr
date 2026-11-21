import { cn } from '@/lib/utils'

export function Logo({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'flex size-10 items-center justify-center rounded-full border font-serif text-xl italic',
          inverted ? 'border-gold text-gold' : 'border-gold text-gold-deep',
        )}
      >
        M
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-2xl font-medium">{"Mariam's"}</span>
        <span
          className={cn(
            'mt-1 text-[10px] font-medium uppercase tracking-[0.35em]',
            inverted ? 'text-gold' : 'text-gold-deep',
          )}
        >
          Modest Wear
        </span>
      </span>
    </span>
  )
}
