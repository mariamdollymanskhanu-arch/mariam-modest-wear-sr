'use client'

import Link from 'next/link'
import { useState } from 'react'
import { formatPrice, ORDER_STATUSES } from '@/lib/data'
import { useStore } from '@/lib/store'
import { StatusBadge } from '@/components/admin/status-badge'

export default function AdminOrdersPage() {
  const { orders } = useStore()
  const [status, setStatus] = useState('all')
  const filtered = status === 'all' ? orders : orders.filter((o) => o.status === status)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-medium md:text-4xl">Orders</h1>
        <label>
          <span className="sr-only">Filter by status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-sm border border-input bg-card px-3 text-sm">
            <option value="all">All statuses</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-border text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th scope="col" className="p-3 font-medium">Order</th>
              <th scope="col" className="p-3 font-medium">Date</th>
              <th scope="col" className="p-3 font-medium">Customer</th>
              <th scope="col" className="p-3 font-medium">Fulfilment</th>
              <th scope="col" className="p-3 font-medium">Payment</th>
              <th scope="col" className="p-3 font-medium">Status</th>
              <th scope="col" className="p-3 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((o) => (
              <tr key={o.id}>
                <td className="p-3">
                  <Link href={`/admin/orders/${o.id}`} className="font-medium underline underline-offset-4">
                    {o.id}
                  </Link>
                </td>
                <td className="p-3">{new Date(o.createdAt).toLocaleDateString('en-GB')}</td>
                <td className="p-3">
                  {o.customer.name}
                  <span className="block text-xs text-muted-foreground">{o.customer.phone}</span>
                </td>
                <td className="p-3">{o.fulfilment === 'delivery' ? `Delivery · ${o.zone}` : 'Collection'}</td>
                <td className="p-3">
                  <span className="block text-xs text-muted-foreground">
                    {o.paymentMethod === 'mobile-money' ? 'Mobile money' : 'On delivery'}
                  </span>
                  <StatusBadge status={o.paymentStatus} />
                </td>
                <td className="p-3">
                  <StatusBadge status={o.status} />
                </td>
                <td className="p-3 text-right">{formatPrice(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="p-6 text-sm text-muted-foreground">No orders to show.</p>}
      </div>
    </div>
  )
}
