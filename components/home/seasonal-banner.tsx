import Image from 'next/image'
import Link from 'next/link'

export function SeasonalBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6">
      <div className="grid overflow-hidden rounded-md bg-primary text-primary-foreground md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto">
          <Image
            src="/images/dress.png"
            alt="Woman in a dusty rose pleated maxi dress"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-5 p-8 md:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Celebration Collection</p>
          <h2 className="text-balance font-serif text-4xl font-medium leading-tight md:text-5xl">
            Dressed for weddings, Eid and every special moment
          </h2>
          <p className="leading-relaxed text-primary-foreground/80">
            Floor-length silhouettes, soft pleats and graceful colours. Order early to secure your size for the
            festive season.
          </p>
          <Link
            href="/shop/dresses"
            className="inline-flex h-12 w-fit items-center rounded-sm bg-gold px-8 text-sm font-medium uppercase tracking-widest text-primary transition-colors hover:bg-gold/90"
          >
            Shop Dresses
          </Link>
        </div>
      </div>
    </section>
  )
}
