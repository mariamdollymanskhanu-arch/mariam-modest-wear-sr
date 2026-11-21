import Image from 'next/image'
import Link from 'next/link'

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Woman wearing a flowing cream abaya and soft gold hijab"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/0 md:via-background/70" />
      <div className="mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-20 md:px-6">
        <div className="flex max-w-lg flex-col gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep">
            {"Welcome to Mariam's"}
          </p>
          <h1 className="text-balance font-serif text-5xl font-medium leading-[1.05] md:text-7xl">
            Modesty in every detail. <em className="font-normal text-gold-deep">Elegance</em> in every moment.
          </h1>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Discover graceful abayas, modest dresses and everyday essentials, thoughtfully sourced and
            delivered to your door across Sierra Leone.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center rounded-sm bg-primary px-8 text-sm font-medium uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Shop Now
            </Link>
            <Link
              href="/shop/abayas"
              className="inline-flex h-12 items-center rounded-sm border border-primary px-8 text-sm font-medium uppercase tracking-widest transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Explore Abayas
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
