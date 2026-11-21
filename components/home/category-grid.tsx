import Image from 'next/image'
import Link from 'next/link'
import { CATEGORIES } from '@/lib/data'
import { SectionHeading } from '@/components/section-heading'

export function CategoryGrid() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Find your perfect piece"
          className="mb-10 items-center text-center"
        />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/shop/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-md">
                <Image
                  src={c.image || '/placeholder.svg'}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4 text-primary-foreground">
                  <span className="font-serif text-xl font-medium md:text-2xl">{c.name}</span>
                  <span className="text-xs uppercase tracking-widest text-gold">Shop now</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
