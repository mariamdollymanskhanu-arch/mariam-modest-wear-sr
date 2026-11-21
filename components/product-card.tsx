import Image from 'next/image'
import Link from 'next/link'
import { formatPrice, getCategory, LOW_STOCK_THRESHOLD, type Product } from '@/lib/data'

export function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock <= 0
  const lowStock = !soldOut && product.stock <= LOW_STOCK_THRESHOLD

  return (
    <article className="group flex flex-col">
      <Link href={`/product/${product.slug}`} className="flex flex-col gap-3">
        <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-muted">
          <Image
            src={product.image || '/placeholder.svg'}
            alt={`${product.name} in ${product.colours[0]}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="rounded-sm bg-card px-2 py-1 text-[10px] font-semibold uppercase tracking-widest">
                New
              </span>
            )}
            {soldOut && (
              <span className="rounded-sm bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground">
                Sold Out
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {getCategory(product.category)?.navLabel}
          </p>
          <h3 className="font-serif text-lg font-medium leading-snug underline-offset-4 group-hover:underline">
            {product.name}
          </h3>
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium">{formatPrice(product.price)}</p>
            {lowStock && <p className="text-xs text-gold-deep">Only {product.stock} left</p>}
          </div>
        </div>
      </Link>
    </article>
  )
}
