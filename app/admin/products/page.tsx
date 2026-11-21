'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { CATEGORIES, formatPrice, getCategory, LOW_STOCK_THRESHOLD } from '@/lib/data'
import { useStore } from '@/lib/store'

export default function AdminProductsPage() {
  const { products, upsertProduct } = useStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const filtered = products.filter(
    (p) =>
      (category === 'all' || p.category === category) && p.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-medium md:text-4xl">Products</h1>
        <Link
          href="/admin/products/new"
          className="inline-flex h-10 items-center gap-2 rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add product
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <label className="flex-1">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="h-10 w-full min-w-48 rounded-sm border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <label>
          <span className="sr-only">Filter by category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 rounded-sm border border-input bg-card px-3 text-sm"
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-border text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th scope="col" className="p-3 font-medium">Product</th>
              <th scope="col" className="p-3 font-medium">Category</th>
              <th scope="col" className="p-3 font-medium">Price</th>
              <th scope="col" className="p-3 font-medium">Stock</th>
              <th scope="col" className="p-3 font-medium">Listed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((p) => (
              <tr key={p.id}>
                <td className="p-3">
                  <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3">
                    <span className="relative block aspect-[3/4] w-10 shrink-0 overflow-hidden rounded-sm bg-muted">
                      <Image src={p.image || '/placeholder.svg'} alt="" fill sizes="40px" className="object-cover" />
                    </span>
                    <span className="font-medium underline-offset-4 hover:underline">{p.name}</span>
                  </Link>
                </td>
                <td className="p-3 text-muted-foreground">{getCategory(p.category)?.name ?? p.category}</td>
                <td className="p-3">{formatPrice(p.price)}</td>
                <td className="p-3">
                  <span
                    className={
                      p.stock === 0
                        ? 'font-medium text-destructive'
                        : p.stock <= LOW_STOCK_THRESHOLD
                          ? 'text-gold-deep'
                          : undefined
                    }
                  >
                    {p.stock === 0 ? 'Sold out' : p.stock}
                  </span>
                </td>
                <td className="p-3">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={p.active}
                      onChange={(e) => upsertProduct({ ...p, active: e.target.checked })}
                      className="size-4 accent-primary"
                    />
                    <span className="sr-only">Show {p.name} on store</span>
                    <span aria-hidden="true">{p.active ? 'Active' : 'Hidden'}</span>
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="p-6 text-sm text-muted-foreground">No products match.</p>}
      </div>
    </div>
  )
}
