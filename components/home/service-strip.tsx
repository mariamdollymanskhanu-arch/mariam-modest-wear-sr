import { Banknote, MessageCircle, Store, Truck } from 'lucide-react'

const ITEMS = [
  { icon: Truck, title: 'Nationwide Delivery', text: 'Freetown and provinces' },
  { icon: Store, title: 'Free Collection', text: 'Pick up in Freetown' },
  { icon: Banknote, title: 'Pay on Delivery', text: 'Or pay with mobile money' },
  { icon: MessageCircle, title: 'WhatsApp Support', text: 'Real people, quick replies' },
]

export function ServiceStrip() {
  return (
    <section aria-label="Our services" className="border-y border-border bg-card">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4 md:px-6">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3">
            <Icon className="size-6 shrink-0 text-gold-deep" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-xs text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
