import type { Metadata } from 'next'
import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { BUSINESS_EMAIL, COLLECTION_POINT, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/data'
import { SectionHeading } from '@/components/section-heading'
import { ContactForm } from '@/components/contact-form'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: "Get in touch with Mariam's Modest Wear on WhatsApp, by email or visit us in Freetown.",
}

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:grid-cols-2 md:px-6 md:py-16">
      <div className="flex flex-col gap-8">
        <SectionHeading
          as="h1"
          eyebrow="Contact Us"
          title="We would love to hear from you"
          description="Questions about sizing, delivery or an order? The quickest way to reach us is WhatsApp."
        />
        <ul className="flex flex-col gap-5">
          <li className="flex gap-4">
            <MessageCircle className="size-6 shrink-0 text-gold-deep" aria-hidden="true" />
            <div>
              <p className="font-medium">WhatsApp</p>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-muted-foreground underline underline-offset-4">
                {WHATSAPP_DISPLAY}
              </a>
            </div>
          </li>
          <li className="flex gap-4">
            <Mail className="size-6 shrink-0 text-gold-deep" aria-hidden="true" />
            <div>
              <p className="font-medium">Email</p>
              <a href={`mailto:${BUSINESS_EMAIL}`} className="text-muted-foreground underline underline-offset-4">
                {BUSINESS_EMAIL}
              </a>
            </div>
          </li>
          <li className="flex gap-4">
            <MapPin className="size-6 shrink-0 text-gold-deep" aria-hidden="true" />
            <div>
              <p className="font-medium">Collection point</p>
              <p className="text-muted-foreground">{COLLECTION_POINT}</p>
            </div>
          </li>
        </ul>
      </div>
      <ContactForm />
    </div>
  )
}
