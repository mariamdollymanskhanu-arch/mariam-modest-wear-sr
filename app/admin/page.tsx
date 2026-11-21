'use client'

import Link from 'next/link'
import { formatPrice, LOW_STOCK_THRESHOLD } from '@/lib/data'
import { useStore } from '@/lib/store'
import { StatusBadge } from '@/components/admin/status-badge'

export default function AdminOverviewPage() {
  const { orders, products } = useStore()
  const activeOrders = orders.filter((o) => o.status !== 'Cancelled')
  const revenue = activeOrders.filter((o) => o.paymentStatus === 'Successful').reduce((s, o) => s + o.total, 0)
  const pending = orders.filter((o) => o.status === 'Pending').length
  const lowStock = products.filter((p) => p.stock <= LOW_STOCK_THRESHOLD)

  const stats = [
    { label: 'Total orders', value: orders.length },
    { label: 'Awaiting confirmation', value: pending },
    { label: 'Paid revenue', value: formatPrice(revenue) },
    { label: 'Active products', value: products.filter((p) => p.active).length },
  ]

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-serif text-3xl font-medium md:text-4xl">Overview</h1>

      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-md border border-border bg-card p-5">
            <dt className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</dt>
            <dd className="mt-2 font-serif text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-md border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm underline underline-offset-4">
              View all
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No orders yet. Orders placed on the store appear here.</p>
          ) : (
            <ul className="divide-y divide-border">
              {orders.slice(0, 6).map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <Link href={`/admin/orders/${o.id}`} className="font-medium underline underline-offset-4">
                    {o.id}
                  </Link>
                  <span className="flex-1 truncate text-muted-foreground">{o.customer.name}</span>
                  <StatusBadge status={o.status} />
                  <span className="w-28 text-right">{formatPrice(o.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-md border border-border bg-card p-5">
          <h2 className="mb-4 font-serif text-2xl">Low stock</h2>
          {lowStock.length === 0 ? (
            <p className="text-sm text-muted-foreground">All products are well stocked.</p>
          ) : (
            <ul className="divide-y divide-border">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-3 text-sm">
                  <Link href={`/admin/products/${p.id}`} className="underline underline-offset-4">
                    {p.name}
                  </Link>
                  <span className={p.stock === 0 ? 'font-medium text-destructive' : 'text-gold-deep'}>
                    {p.stock === 0 ? 'Sold out' : `${p.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
