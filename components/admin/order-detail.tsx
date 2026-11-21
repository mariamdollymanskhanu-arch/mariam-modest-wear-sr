'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ORDER_STATUSES, whatsappLink, type OrderStatus, type PaymentStatus } from '@/lib/data'
import { useStore } from '@/lib/store'
import { OrderDetails, OrderTimeline } from '@/components/order/order-summary'

const PAYMENT_STATUSES: PaymentStatus[] = ['Pending', 'Successful', 'Failed', 'Refunded']

export function AdminOrderDetail({ id }: { id: string }) {
  const { orders, updateOrderStatus, updatePaymentStatus, hydrated } = useStore()
  const order = orders.find((o) => o.id === id)

  if (!order) {
    return hydrated ? (
      <p>
        Order not found.{' '}
        <Link href="/admin/orders" className="underline">
          Back to orders
        </Link>
      </p>
    ) : null
  }

  const statuses = ORDER_STATUSES.filter((s) =>
    order.fulfilment === 'collection' ? s !== 'Dispatched' : s !== 'Ready for Collection',
  )

  return (
    <div className="flex max-w-4xl flex-col gap-6">
      <Link href="/admin/orders" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All orders
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-medium md:text-4xl">{order.id}</h1>
          <p className="text-sm text-muted-foreground">Placed {new Date(order.createdAt).toLocaleString('en-GB')}</p>
        </div>
        <a
          href={whatsappLink(`Hello ${order.customer.name}, this is Mariam's Modest Wear about your order ${order.id}.`).replace(
            /wa\.me\/\d+/,
            `wa.me/${order.customer.phone.replace(/\D/g, '').replace(/^0/, '232')}`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center rounded-sm border border-primary px-4 text-sm font-medium"
        >
          Message customer
        </a>
      </div>

      <section className="grid gap-4 rounded-md border border-border bg-card p-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Order status</span>
          <select
            value={order.status}
            onChange={(e) => {
              const next = e.target.value as OrderStatus
              if (next === 'Cancelled' && !window.confirm('Cancel this order?')) return
              updateOrderStatus(order.id, next)
            }}
            className="h-10 rounded-sm border border-input bg-background px-3"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Payment status</span>
          <select
            value={order.paymentStatus}
            onChange={(e) => updatePaymentStatus(order.id, e.target.value as PaymentStatus)}
            className="h-10 rounded-sm border border-input bg-background px-3"
          >
            {PAYMENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <div className="sm:col-span-2">
          <OrderTimeline order={order} />
        </div>
      </section>

      {order.notes && (
        <p className="rounded-md bg-muted p-4 text-sm">
          <strong className="font-medium">Customer note:</strong> {order.notes}
        </p>
      )}

      <OrderDetails order={order} />
    </div>
  )
}
