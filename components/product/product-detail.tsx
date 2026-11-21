'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Check, Minus, Plus, Truck } from 'lucide-react'
import { formatPrice, getCategory, LOW_STOCK_THRESHOLD, whatsappLink } from '@/lib/data'
import { useStore } from '@/lib/store'
import { ProductCard } from '@/components/product-card'
import { cn } from '@/lib/utils'

export function ProductDetail({ slug }: { slug: string }) {
  const { products, hydrated, addToCart } = useStore()
  const product = products.find((p) => p.slug === slug && p.active)
  const [size, setSize] = useState('')
  const [colour, setColour] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-32 text-center">
        {hydrated ? (
          <>
            <h1 className="font-serif text-3xl">Product not found</h1>
            <Link href="/shop" className="underline underline-offset-4">
              Back to the shop
            </Link>
          </>
        ) : (
          <p className="text-muted-foreground">Loading...</p>
        )}
      </div>
    )
  }

  const category = getCategory(product.category)
  const soldOut = product.stock <= 0
  const selectedSize = product.sizes.length === 1 ? product.sizes[0] : size
  const selectedColour = product.colours.length === 1 ? product.colours[0] : colour
  const related = products
    .filter((p) => p.active && p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  function handleAdd() {
    if (!product) return
    if (!selectedSize || !selectedColour) {
      setError(!selectedSize ? 'Please choose a size.' : 'Please choose a colour.')
      return
    }
    setError('')
    addToCart({ productId: product.id, size: selectedSize, colour: selectedColour, quantity })
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
        <Link href="/" className="hover:underline">
          Home
        </Link>{' '}
        /{' '}
        <Link href={`/shop/${product.category}`} className="hover:underline">
          {category?.name}
        </Link>{' '}
        / <span aria-current="page">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-muted">
          <Image
            src={product.image || '/placeholder.svg'}
            alt={`${product.name} in ${product.colours[0]}`}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">{category?.name}</p>
            <h1 className="text-balance font-serif text-4xl font-medium leading-tight md:text-5xl">
              {product.name}
            </h1>
            <p className="text-2xl">{formatPrice(product.price)}</p>
            <p
              className={cn(
                'text-sm',
                soldOut ? 'text-destructive' : product.stock <= LOW_STOCK_THRESHOLD ? 'text-gold-deep' : 'text-muted-foreground',
              )}
            >
              {soldOut
                ? 'Sold out'
                : product.stock <= LOW_STOCK_THRESHOLD
                  ? `Only ${product.stock} left in stock`
                  : 'In stock'}
            </p>
          </div>

          <p className="leading-relaxed text-muted-foreground">{product.description}</p>

          {product.colours.length > 1 && (
            <fieldset>
              <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">
                Colour{colour && <span className="ml-2 font-normal normal-case tracking-normal text-muted-foreground">{colour}</span>}
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.colours.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={colour === c}
                    onClick={() => setColour(c)}
                    className={cn(
                      'rounded-sm border px-4 py-2 text-sm transition-colors',
                      colour === c ? 'border-primary bg-primary text-primary-foreground' : 'border-input hover:border-primary',
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {product.sizes.length > 1 && (
            <fieldset>
              <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">Size</legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={size === s}
                    onClick={() => setSize(s)}
                    className={cn(
                      'min-w-12 rounded-sm border px-3 py-2 text-sm transition-colors',
                      size === s ? 'border-primary bg-primary text-primary-foreground' : 'border-input hover:border-primary',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {!soldOut && (
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex h-12 items-center rounded-sm border border-input">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-full w-12 items-center justify-center hover:bg-muted"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-10 text-center" aria-live="polite" aria-label={`Quantity ${quantity}`}>
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="flex h-full w-12 items-center justify-center hover:bg-muted"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-primary px-8 text-sm font-medium uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {added ? (
                  <>
                    <Check className="size-4" aria-hidden="true" /> Added to bag
                  </>
                ) : (
                  'Add to bag'
                )}
              </button>
            </div>
          )}

          <p role="alert" className="min-h-5 text-sm text-destructive">
            {error}
          </p>
          {added && (
            <Link href="/cart" className="-mt-4 w-fit text-sm underline underline-offset-4">
              View bag and checkout
            </Link>
          )}

          <a
            href={whatsappLink(`Hello, I'm interested in the ${product.name}. Is it available?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-sm underline underline-offset-4 hover:text-gold-deep"
          >
            Ask about this item on WhatsApp
          </a>

          <dl className="flex flex-col divide-y divide-border border-y border-border text-sm">
            <div className="flex gap-4 py-4">
              <dt className="w-28 shrink-0 font-medium">Material</dt>
              <dd className="text-muted-foreground">{product.material}</dd>
            </div>
            <div className="flex gap-4 py-4">
              <dt className="w-28 shrink-0 font-medium">Care</dt>
              <dd className="text-muted-foreground">{product.care}</dd>
            </div>
            <div className="flex gap-4 py-4">
              <dt className="w-28 shrink-0 font-medium">Sizes</dt>
              <dd className="text-muted-foreground">{product.sizes.join(', ')}</dd>
            </div>
          </dl>

          <div className="flex items-start gap-3 rounded-md bg-muted p-4 text-sm">
            <Truck className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
            <p className="leading-relaxed text-muted-foreground">
              Delivery across Freetown in 1 to 2 days and to the provinces in 3 to 5 days. Free collection in
              Freetown.{' '}
              <Link href="/policies/delivery-returns" className="underline underline-offset-4">
                Delivery & returns
              </Link>
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 font-serif text-3xl font-medium">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
