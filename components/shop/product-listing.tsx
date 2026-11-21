'use client'

import { useMemo, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { ProductCard } from '@/components/product-card'
import { cn } from '@/lib/utils'

type Sort = 'newest' | 'price-asc' | 'price-desc' | 'popular'

const PRICE_RANGES = [
  { id: 'all', label: 'Any price', min: 0, max: Infinity },
  { id: 'under-200', label: 'Under Le 200', min: 0, max: 200 },
  { id: '200-500', label: 'Le 200 to Le 500', min: 200, max: 500 },
  { id: 'over-500', label: 'Over Le 500', min: 500, max: Infinity },
]

export function ProductListing({ category, initialQuery = '' }: { category?: string; initialQuery?: string }) {
  const { products } = useStore()
  const [query, setQuery] = useState(initialQuery)
  const [sizes, setSizes] = useState<string[]>([])
  const [colours, setColours] = useState<string[]>([])
  const [price, setPrice] = useState('all')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState<Sort>('newest')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const base = useMemo(
    () => products.filter((p) => p.active && (!category || p.category === category)),
    [products, category],
  )
  const allSizes = useMemo(() => [...new Set(base.flatMap((p) => p.sizes))], [base])
  const allColours = useMemo(() => [...new Set(base.flatMap((p) => p.colours))].sort(), [base])

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === price) ?? PRICE_RANGES[0]
    const q = query.trim().toLowerCase()
    const filtered = base.filter(
      (p) =>
        (!q || `${p.name} ${p.description} ${p.category} ${p.colours.join(' ')}`.toLowerCase().includes(q)) &&
        (sizes.length === 0 || p.sizes.some((s) => sizes.includes(s))) &&
        (colours.length === 0 || p.colours.some((c) => colours.includes(c))) &&
        p.price >= range.min &&
        p.price < range.max &&
        (!inStockOnly || p.stock > 0),
    )
    return [...filtered].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'popular') return Number(!!b.isPopular) - Number(!!a.isPopular)
      return Number(!!b.isNew) - Number(!!a.isNew)
    })
  }, [base, query, sizes, colours, price, inStockOnly, sort])

  const activeCount = sizes.length + colours.length + (price !== 'all' ? 1 : 0) + (inStockOnly ? 1 : 0)

  function toggle(list: string[], value: string, set: (v: string[]) => void) {
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])
  }

  function reset() {
    setSizes([])
    setColours([])
    setPrice('all')
    setInStockOnly(false)
    setQuery('')
  }

  const filters = (
    <div className="flex flex-col gap-8">
      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">Size</legend>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={sizes.includes(s)}
              onClick={() => toggle(sizes, s, setSizes)}
              className={cn(
                'min-w-11 rounded-sm border border-input px-3 py-2 text-sm transition-colors',
                sizes.includes(s) ? 'border-primary bg-primary text-primary-foreground' : 'hover:border-primary',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">Colour</legend>
        <div className="flex flex-col gap-2">
          {allColours.map((c) => (
            <label key={c} className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={colours.includes(c)}
                onChange={() => toggle(colours, c, setColours)}
                className="size-4 accent-primary"
              />
              {c}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">Price</legend>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((r) => (
            <label key={r.id} className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="radio"
                name="price"
                checked={price === r.id}
                onChange={() => setPrice(r.id)}
                className="size-4 accent-primary"
              />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="size-4 accent-primary"
        />
        In stock only
      </label>
      {activeCount > 0 && (
        <button type="button" onClick={reset} className="w-fit text-sm underline underline-offset-4">
          Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
      <div className="flex flex-col gap-4 border-y border-border py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 rounded-sm border border-input px-4 py-2 text-sm lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Filters{activeCount > 0 && ` (${activeCount})`}
          </button>
          <label htmlFor="listing-search" className="sr-only">
            Search in results
          </label>
          <input
            id="listing-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="h-10 w-full rounded-sm border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring md:w-72"
          />
        </div>
        <div className="flex items-center justify-between gap-4 md:justify-end">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {results.length} {results.length === 1 ? 'product' : 'products'}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-10 rounded-sm border border-input bg-card px-3 text-sm"
            >
              <option value="newest">Newest</option>
              <option value="popular">Most popular</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 flex gap-10">
        <aside aria-label="Filters" className="hidden w-56 shrink-0 lg:block">
          {filters}
        </aside>

        <div className="flex-1">
          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-24 text-center">
              <p className="font-serif text-2xl">No products match your search</p>
              <button type="button" onClick={reset} className="text-sm underline underline-offset-4">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button
            type="button"
            aria-label="Close filters"
            className="absolute inset-0 bg-primary/40"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col bg-background">
            <div className="flex items-center justify-between border-b border-border p-4">
              <p className="font-serif text-xl">Filters</p>
              <button type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)}>
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{filters}</div>
            <div className="border-t border-border p-4">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="h-12 w-full rounded-sm bg-primary text-sm font-medium uppercase tracking-widest text-primary-foreground"
              >
                Show {results.length} products
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
