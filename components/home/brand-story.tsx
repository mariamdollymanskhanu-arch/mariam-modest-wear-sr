import Link from 'next/link'
import { whatsappLink } from '@/lib/data'

export function BrandStory() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center md:py-28">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Our Story</p>
      <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight md:text-5xl">
        Modest fashion that feels like you
      </h2>
      <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
        {"Mariam's Modest Wear was created for women who believe modesty and style belong together. We carefully select pieces from abroad that combine simplicity, luxury and comfort, and offer them at prices that make elegance accessible for every woman in Sierra Leone."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="inline-flex h-12 items-center rounded-sm bg-primary px-8 text-sm font-medium uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
        >
          Start Shopping
        </Link>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center rounded-sm border border-primary px-8 text-sm font-medium uppercase tracking-widest hover:bg-primary hover:text-primary-foreground"
        >
          Ask on WhatsApp
        </a>
      </div>
    </section>
  )
}
