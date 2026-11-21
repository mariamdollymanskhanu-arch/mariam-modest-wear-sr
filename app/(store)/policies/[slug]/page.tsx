import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { COLLECTION_POINT, DELIVERY_ZONES, formatPrice } from '@/lib/data'

const POLICIES: Record<string, { title: string; sections: { heading: string; body: string[] }[] }> = {
  'delivery-returns': {
    title: 'Delivery & Returns',
    sections: [
      {
        heading: 'Delivery',
        body: [
          ...DELIVERY_ZONES.map((z) => `${z.name}: ${formatPrice(z.fee)}, usually ${z.eta}.`),
          `Free collection is available from ${COLLECTION_POINT}.`,
          'We will call or message you on WhatsApp before delivery. Please make sure someone is available to receive the order.',
        ],
      },
      {
        heading: 'Returns & exchanges',
        body: [
          'Items can be exchanged within 7 days of delivery if they are unworn, unwashed and have their original tags.',
          'For hygiene reasons, hijabs, underscarves and accessories cannot be returned unless faulty.',
          'To start an exchange, contact us on WhatsApp with your order number.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'What we collect',
        body: [
          'We collect your name, phone number, optional email and delivery address so we can process and deliver your orders.',
        ],
      },
      {
        heading: 'How we use it',
        body: [
          'Your details are used only to fulfil orders, provide customer service and, with your permission, share new arrivals.',
          'We never sell your information to third parties.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Orders',
        body: [
          'All prices are in Sierra Leonean Leones (SLE). An order is confirmed once we contact you and, for mobile money orders, once payment is received.',
          'Stock is limited. If an item becomes unavailable after you order, we will contact you to offer an alternative or a refund.',
        ],
      },
      {
        heading: 'Payment',
        body: ['We accept mobile money and payment on delivery or collection.'],
      },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  return { title: POLICIES[slug]?.title }
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const policy = POLICIES[slug]
  if (!policy) notFound()

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <h1 className="font-serif text-4xl font-medium md:text-5xl">{policy.title}</h1>
      {policy.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="mb-3 font-serif text-2xl">{s.heading}</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-muted-foreground">
            {s.body.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  )
}
