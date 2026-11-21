import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CATEGORIES, getCategory } from '@/lib/data'
import { ProductListing } from '@/components/shop/product-listing'
import { SectionHeading } from '@/components/section-heading'

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const c = getCategory(category)
  return c ? { title: c.name, description: c.description } : {}
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const c = getCategory(category)
  if (!c) notFound()

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:underline">
            Home
          </Link>{' '}
          /{' '}
          <Link href="/shop" className="hover:underline">
            Shop
          </Link>{' '}
          / <span aria-current="page">{c.name}</span>
        </nav>
        <SectionHeading as="h1" eyebrow="Category" title={c.name} description={c.description} />
      </div>
      <ProductListing category={c.slug} />
    </>
  )
}
