'use client'

import Link from 'next/link'
import { useState } from 'react'
import { formatPrice } from '@/lib/data'
import { useStore } from '@/lib/store'

const digits = (s: string) => s.replace(/\D/g, '').slice(-8)
const inputClass =
  'h-11 rounded-sm border border-input bg-card px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function AccountView() {
  const { hydrated, customer, orders, signIn, signOut } = useStore()
  const [error, setError] = useState('')

  if (!hydrated) return <p className="mx-auto max-w-4xl px-4 py-16 text-muted-foreground">Loading...</p>

  if (!customer) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <h1 className="font-serif text-4xl font-medium">My account</h1>
        <p className="mt-3 text-muted-foreground">
          Sign in or create an account with your name and phone number to view your order history and checkout faster.
        </p>
        <form
          className="mt-8 flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            const name = String(data.get('name') ?? '').trim()
            const phone = String(data.get('phone') ?? '').trim()
            const email = String(data.get('email') ?? '').trim()
            if (name.length < 2 || digits(phone).length < 8) {
              setError('Please enter your name and a valid phone number.')
              return
            }
            signIn({ name, phone, email: email || undefined })
          }}
        >
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Full name</span>
            <input name="name" autoComplete="name" className={inputClass} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Phone number</span>
            <input name="phone" type="tel" autoComplete="tel" className={inputClass} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Email (optional)</span>
            <input name="email" type="email" autoComplete="email" className={inputClass} />
          </label>
          <p role="alert" className="min-h-5 text-sm text-destructive">
            {error}
          </p>
          <button
            type="submit"
            className="h-12 rounded-sm bg-primary text-sm font-medium uppercase tracking-widest text-primary-foreground"
          >
            Continue
          </button>
        </form>
      </div>
    )
  }

  const myOrders = orders.filter((o) => digits(o.customer.phone) === digits(customer.phone))

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">My Account</p>
          <h1 className="mt-2 font-serif text-4xl font-medium">Welcome, {customer.name.split(' ')[0]}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {customer.phone}
            {customer.email && ` · ${customer.email}`}
          </p>
        </div>
        <button type="button" onClick={signOut} className="text-sm underline underline-offset-4">
          Sign out
        </button>
      </div>

      <h2 className="mb-4 mt-12 font-serif text-2xl">Order history</h2>
      {myOrders.length === 0 ? (
        <div className="rounded-md border border-border bg-card p-8">
          <p>You have not placed any orders yet.</p>
          <Link href="/shop" className="mt-3 inline-block text-sm underline underline-offset-4">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-md border border-border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th scope="col" className="p-4 font-medium">Order</th>
                <th scope="col" className="p-4 font-medium">Date</th>
                <th scope="col" className="p-4 font-medium">Status</th>
                <th scope="col" className="p-4 font-medium">Payment</th>
                <th scope="col" className="p-4 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {myOrders.map((o) => (
                <tr key={o.id}>
                  <td className="p-4">
                    <Link href={`/order/${o.id}`} className="font-medium underline underline-offset-4">
                      {o.id}
                    </Link>
                  </td>
                  <td className="p-4">{new Date(o.createdAt).toLocaleDateString('en-GB')}</td>
                  <td className="p-4">{o.status}</td>
                  <td className="p-4">{o.paymentStatus}</td>
                  <td className="p-4 text-right">{formatPrice(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
