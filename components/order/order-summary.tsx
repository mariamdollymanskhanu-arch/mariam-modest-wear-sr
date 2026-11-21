import Image from 'next/image'
import { Check } from 'lucide-react'
import { COLLECTION_POINT, formatPrice, type Order, type OrderStatus } from '@/lib/data'
import { cn } from '@/lib/utils'

export function statusSteps(order: Order): OrderStatus[] {
  return order.fulfilment === 'collection'
    ? ['Pending', 'Confirmed', 'Processing', 'Ready for Collection', 'Delivered']
    : ['Pending', 'Confirmed', 'Processing', 'Dispatched', 'Delivered']
}

export function OrderTimeline({ order }: { order: Order }) {
  if (order.status === 'Cancelled') {
    return <p className="rounded-md bg-destructive/10 p-4 text-sm text-destructive">This order has been cancelled.</p>
  }
  const steps = statusSteps(order)
  const current = steps.indexOf(order.status)

  return (
    <ol className="flex flex-col gap-0 sm:flex-row" aria-label="Order progress">
      {steps.map((step, i) => {
        const done = i <= current
        const label = step === 'Delivered' && order.fulfilment === 'collection' ? 'Collected' : step
        return (
          <li key={step} className="flex flex-1 items-center gap-3 py-2 sm:flex-col sm:gap-2 sm:text-center">
            <span
              className={cn(
                'flex size-8 shrink-0 items-center justify-center rounded-full border text-xs',
                done ? 'border-primary bg-primary text-primary-foreground' : 'border-input text-muted-foreground',
              )}
              aria-hidden="true"
            >
              {done ? <Check className="size-4" /> : i + 1}
            </span>
            <span className={cn('text-xs', done ? 'font-medium' : 'text-muted-foreground')}>
              {label}
              {i === current && <span className="sr-only"> (current status)</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export function OrderDetails({ order }: { order: Order }) {
  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col divide-y divide-border border-y border-border">
        {order.items.map((item) => (
          <li key={`${item.productId}-${item.size}-${item.colour}`} className="flex gap-4 py-4 text-sm">
            <div className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden rounded-sm bg-muted">
              <Image src={item.image || '/placeholder.svg'} alt="" fill sizes="56px" className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-muted-foreground">
                {item.colour} &middot; {item.size} &middot; Qty {item.quantity}
              </p>
            </div>
            <p>{formatPrice(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Customer</dt>
          <dd>
            {order.customer.name} &middot; {order.customer.phone}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{order.fulfilment === 'delivery' ? 'Delivery to' : 'Collection from'}</dt>
          <dd>{order.fulfilment === 'delivery' ? `${order.address}, ${order.zone}` : COLLECTION_POINT}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Payment</dt>
          <dd>
            {order.paymentMethod === 'mobile-money' ? 'Mobile money' : 'Pay on delivery / collection'} &middot;{' '}
            {order.paymentStatus}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Totals</dt>
          <dd>
            Subtotal {formatPrice(order.subtotal)} &middot; Delivery{' '}
            {order.deliveryFee ? formatPrice(order.deliveryFee) : 'Free'} &middot;{' '}
            <strong className="font-medium">Total {formatPrice(order.total)}</strong>
          </dd>
        </div>
      </dl>
    </div>
  )
}
