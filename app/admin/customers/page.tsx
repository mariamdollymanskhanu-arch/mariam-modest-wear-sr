'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { formatPrice } from '@/lib/data'
import { useStore } from '@/lib/store'

export default function AdminCustomersPage() {
  const { orders } = useStore()

  const customers = useMemo(() => {
    const map = new Map<
      string,
      { name: string; phone: string; email?: string; orders: string[]; spent: number; last: string }
    >()
    for (const o of orders) {
      const key = o.customer.phone.replace(/\D/g, '').slice(-8)
      const entry = map.get(key) ?? { ...o.customer, orders: [], spent: 0, last: o.createdAt }
      entry.orders.push(o.id)
      if (o.status !== 'Cancelled') entry.spent += o.total
      if (o.createdAt > entry.last) entry.last = o.createdAt
      if (!entry.email && o.customer.email) entry.email = o.customer.email
      map.set(key, entry)
    }
    return [...map.values()].sort((a, b) => b.last.localeCompare(a.last))
  }, [orders])

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-serif text-3xl font-medium md:text-4xl">Customers</h1>
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-border text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th scope="col" className="p-3 font-medium">Name</th>
              <th scope="col" className="p-3 font-medium">Contact</th>
              <th scope="col" className="p-3 font-medium">Orders</th>
              <th scope="col" className="p-3 font-medium">Last order</th>
              <th scope="col" className="p-3 text-right font-medium">Total spent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {customers.map((c) => (
              <tr key={c.phone}>
                <td className="p-3 font-medium">{c.name}</td>
                <td className="p-3">
                  {c.phone}
                  {c.email && <span className="block text-xs text-muted-foreground">{c.email}</span>}
                </td>
                <td className="p-3">
                  <span className="flex flex-wrap gap-x-2">
                    {c.orders.map((id) => (
                      <Link key={id} href={`/admin/orders/${id}`} className="underline underline-offset-4">
                        {id}
                      </Link>
                    ))}
                  </span>
                </td>
                <td className="p-3">{new Date(c.last).toLocaleDateString('en-GB')}</td>
                <td className="p-3 text-right">{formatPrice(c.spent)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {customers.length === 0 && (
          <p className="p-6 text-sm text-muted-foreground">Customers appear here once they place an order.</p>
        )}
      </div>
    </div>
  )
}
