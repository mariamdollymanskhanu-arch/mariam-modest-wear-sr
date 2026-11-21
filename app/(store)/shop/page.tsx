import type { Metadata } from 'next'
import { ProductListing } from '@/components/shop/product-listing'
import { SectionHeading } from '@/components/section-heading'

export const metadata: Metadata = {
  title: 'Shop All',
  description: 'Browse every piece at Mariam\'s Modest Wear: abayas, dresses, hijabs, school sets and more.',
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <SectionHeading
          as="h1"
          eyebrow="The Collection"
          title={q ? `Results for "${q}"` : 'Shop All'}
          description="Elegant, modest pieces for every day and every occasion."
        />
      </div>
      <ProductListing key={q} initialQuery={q} />
    </>
  )
}
