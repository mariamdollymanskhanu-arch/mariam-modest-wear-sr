'use client'

import Link from 'next/link'
import { CircleCheck } from 'lucide-react'
import { formatPrice, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/data'
import { useStore } from '@/lib/store'
import { OrderDetails, OrderTimeline } from '@/components/order/order-summary'

export function OrderConfirmation({ id }: { id: string }) {
  const { orders, hydrated } = useStore()
  const order = orders.find((o) => o.id === id)

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-32 text-center">
        {hydrated ? (
          <>
            <h1 className="font-serif text-3xl">Order not found</h1>
            <Link href="/track" className="mt-4 inline-block underline underline-offset-4">
              Track an order
            </Link>
          </>
        ) : (
          <p className="text-muted-foreground">Loading...</p>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <CircleCheck className="size-12 text-gold-deep" aria-hidden="true" />
        <h1 className="font-serif text-4xl font-medium md:text-5xl">Thank you, {order.customer.name.split(' ')[0]}</h1>
        <p className="text-muted-foreground">
          Your order <strong className="font-medium text-foreground">{order.id}</strong> has been received. We will
          contact you on {order.customer.phone} to confirm.
        </p>
      </div>

      {order.paymentMethod === 'mobile-money' && order.paymentStatus === 'Pending' && (
        <section className="mt-10 rounded-md border border-gold bg-card p-6">
          <h2 className="font-serif text-2xl">Complete your payment</h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>
              Send <strong className="font-medium text-foreground">{formatPrice(order.total)}</strong> via Orange Money
              or Africell Money to <strong className="font-medium text-foreground">{WHATSAPP_DISPLAY}</strong>.
            </li>
            <li>
              Use your order number <strong className="font-medium text-foreground">{order.id}</strong> as the
              reference.
            </li>
            <li>Send us your payment confirmation on WhatsApp. We will confirm your order straight away.</li>
          </ol>
          <a
            href={whatsappLink(`Hello, I have paid ${formatPrice(order.total)} for order ${order.id}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-11 items-center rounded-sm bg-primary px-6 text-sm font-medium uppercase tracking-widest text-primary-foreground"
          >
            Send confirmation on WhatsApp
          </a>
        </section>
      )}

      <section className="mt-10 rounded-md border border-border bg-card p-6">
        <h2 className="mb-4 font-serif text-2xl">Order status</h2>
        <OrderTimeline order={order} />
      </section>

      <section className="mt-10">
        <h2 className="mb-4 font-serif text-2xl">Order details</h2>
        <OrderDetails order={order} />
      </section>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="inline-flex h-12 items-center rounded-sm border border-primary px-8 text-sm font-medium uppercase tracking-widest hover:bg-primary hover:text-primary-foreground"
        >
          Continue shopping
        </Link>
        <Link
          href={`/track?order=${order.id}`}
          className="inline-flex h-12 items-center rounded-sm bg-primary px-8 text-sm font-medium uppercase tracking-widest text-primary-foreground"
        >
          Track this order
        </Link>
      </div>
    </div>
  )
}
