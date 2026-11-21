import type { Metadata } from 'next'
import { SEED_PRODUCTS } from '@/lib/data'
import { ProductDetail } from '@/components/product/product-detail'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = SEED_PRODUCTS.find((x) => x.slug === slug)
  return p ? { title: p.name, description: p.description } : { title: 'Product' }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <ProductDetail slug={slug} />
}
