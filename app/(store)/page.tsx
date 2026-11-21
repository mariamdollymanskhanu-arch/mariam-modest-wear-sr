import { HomeHero } from '@/components/home/hero'
import { CategoryGrid } from '@/components/home/category-grid'
import { ProductRail } from '@/components/home/product-rail'
import { BrandStory } from '@/components/home/brand-story'
import { SeasonalBanner } from '@/components/home/seasonal-banner'
import { ServiceStrip } from '@/components/home/service-strip'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ServiceStrip />
      <ProductRail
        eyebrow="Featured Collection"
        title="The Signature Edit"
        filter="featured"
      />
      <CategoryGrid />
      <ProductRail eyebrow="Just Arrived" title="New Arrivals" filter="new" />
      <SeasonalBanner />
      <ProductRail eyebrow="Customer Favourites" title="Popular Pieces" filter="popular" />
      <BrandStory />
    </>
  )
}
