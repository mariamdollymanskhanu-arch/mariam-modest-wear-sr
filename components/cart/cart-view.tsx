'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { formatPrice } from '@/lib/data'
import { useCartTotals, useStore } from '@/lib/store'

export function CartView() {
  const { hydrated, updateCartQuantity, removeFromCart } = useStore()
  const { lines, subtotal } = useCartTotals()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <h1 className="mb-10 font-serif text-4xl font-medium md:text-5xl">Your Shopping Bag</h1>

      {!hydrated ? (
        <p className="text-muted-foreground">Loading your bag...</p>
      ) : lines.length === 0 ? (
        <div className="flex flex-col items-start gap-4 rounded-md border border-border bg-card p-10">
          <p className="font-serif text-2xl">Your bag is empty</p>
          <p className="text-muted-foreground">Discover pieces you will love in our latest collection.</p>
          <Link
            href="/shop"
            className="inline-flex h-12 items-center rounded-sm bg-primary px-8 text-sm font-medium uppercase tracking-widest text-primary-foreground"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {lines.map(({ item, index, product, lineTotal }) => (
              <li key={`${item.productId}-${item.size}-${item.colour}`} className="flex gap-4 py-6">
                <Link href={`/product/${product.slug}`} className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-sm bg-muted md:w-28">
                  <Image src={product.image || '/placeholder.svg'} alt={product.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link href={`/product/${product.slug}`} className="font-serif text-lg font-medium hover:underline">
                        {product.name}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {item.colour} &middot; Size {item.size}
                      </p>
                      <p className="text-sm text-muted-foreground">{formatPrice(product.price)} each</p>
                    </div>
                    <p className="font-medium">{formatPrice(lineTotal)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex h-10 items-center rounded-sm border border-input">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => updateCartQuantity(index, item.quantity - 1)}
                        className="flex h-full w-10 items-center justify-center hover:bg-muted"
                      >
                        <Minus className="size-4" />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => updateCartQuantity(index, item.quantity + 1)}
                        disabled={item.quantity >= product.stock}
                        className="flex h-full w-10 items-center justify-center hover:bg-muted disabled:opacity-40"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(index)}
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-4" aria-hidden="true" /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-md border border-border bg-card p-6">
            <h2 className="mb-4 font-serif text-2xl">Order Summary</h2>
            <dl className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <dt>Delivery</dt>
                <dd>Calculated at checkout</dd>
              </div>
            </dl>
            <Link
              href="/checkout"
              className="mt-6 flex h-12 w-full items-center justify-center rounded-sm bg-primary text-sm font-medium uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
            >
              Proceed to checkout
            </Link>
            <Link href="/shop" className="mt-4 block text-center text-sm underline underline-offset-4">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
