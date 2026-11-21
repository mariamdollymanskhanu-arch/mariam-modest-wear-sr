'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { OrderDetails, OrderTimeline } from '@/components/order/order-summary'

const digits = (s: string) => s.replace(/\D/g, '').slice(-8)

export function TrackOrder({ initialId }: { initialId: string }) {
  const { orders } = useStore()
  const [id, setId] = useState(initialId)
  const [phone, setPhone] = useState('')
  const [searched, setSearched] = useState(false)

  const match = searched
    ? orders.find((o) => o.id.toLowerCase() === id.trim().toLowerCase() && digits(o.customer.phone) === digits(phone))
    : undefined

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <h1 className="font-serif text-4xl font-medium md:text-5xl">Track your order</h1>
      <p className="mt-3 text-muted-foreground">Enter your order number and the phone number used at checkout.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          setSearched(true)
        }}
        className="mt-8 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Order number</span>
          <input
            required
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="MMW-123456"
            className="h-11 rounded-sm border border-input bg-card px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Phone number</span>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="076 123 456"
            className="h-11 rounded-sm border border-input bg-card px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <button
          type="submit"
          className="h-11 rounded-sm bg-primary px-6 text-sm font-medium uppercase tracking-widest text-primary-foreground"
        >
          Track
        </button>
      </form>

      <div aria-live="polite" className="mt-10">
        {searched &&
          (match ? (
            <div className="flex flex-col gap-8">
              <section className="rounded-md border border-border bg-card p-6">
                <h2 className="mb-4 font-serif text-2xl">
                  {match.id} &middot; {match.status}
                </h2>
                <OrderTimeline order={match} />
              </section>
              <OrderDetails order={match} />
            </div>
          ) : (
            <p className="rounded-md bg-muted p-4 text-sm">
              We could not find an order with those details. Please check and try again, or contact us on WhatsApp.
            </p>
          ))}
      </div>
    </div>
  )
}
