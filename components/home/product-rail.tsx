'use client'

import Link from 'next/link'
import { useStore } from '@/lib/store'
import { ProductCard } from '@/components/product-card'
import { SectionHeading } from '@/components/section-heading'

type Filter = 'featured' | 'new' | 'popular'

export function ProductRail({ eyebrow, title, filter }: { eyebrow: string; title: string; filter: Filter }) {
  const { products } = useStore()
  const items = products
    .filter((p) => p.active)
    .filter((p) =>
      filter === 'featured' ? p.isFeatured : filter === 'new' ? p.isNew : p.isPopular,
    )
    .slice(0, 4)

  if (items.length === 0) return null

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
      <div className="mb-10 flex items-end justify-between gap-4">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Link href="/shop" className="shrink-0 text-sm underline underline-offset-4 hover:text-gold-deep">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
