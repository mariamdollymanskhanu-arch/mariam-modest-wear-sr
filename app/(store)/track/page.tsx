import type { Metadata } from 'next'
import { TrackOrder } from '@/components/order/track-order'

export const metadata: Metadata = { title: 'Track an Order' }

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order = '' } = await searchParams
  return <TrackOrder initialId={order} />
}
