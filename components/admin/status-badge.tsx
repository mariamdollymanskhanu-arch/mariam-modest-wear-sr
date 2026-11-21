import { cn } from '@/lib/utils'

export function StatusBadge({ status }: { status: string }) {
  const tone =
    status === 'Cancelled' || status === 'Failed'
      ? 'bg-destructive/10 text-destructive'
      : status === 'Delivered' || status === 'Successful'
        ? 'bg-primary text-primary-foreground'
        : status === 'Pending'
          ? 'bg-gold/25 text-foreground'
          : 'bg-muted text-foreground'
  return <span className={cn('inline-block rounded-full px-2.5 py-0.5 text-xs font-medium', tone)}>{status}</span>
}
