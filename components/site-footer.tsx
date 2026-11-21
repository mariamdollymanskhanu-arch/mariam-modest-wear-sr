import Link from 'next/link'
import { BUSINESS_EMAIL, CATEGORIES, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/data'
import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo inverted />
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/80">
            Elegant, affordable modest fashion for women across Sierra Leone. Modesty in every detail,
            elegance in every moment.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">Shop</h2>
          <ul className="flex flex-col gap-2 text-sm text-primary-foreground/85">
            <li>
              <Link href="/shop" className="hover:text-gold">
                Shop All
              </Link>
            </li>
            {CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`} className="hover:text-gold">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Customer Care
          </h2>
          <ul className="flex flex-col gap-2 text-sm text-primary-foreground/85">
            <li>
              <Link href="/account" className="hover:text-gold">
                My Account & Orders
              </Link>
            </li>
            <li>
              <Link href="/track" className="hover:text-gold">
                Track an Order
              </Link>
            </li>
            <li>
              <Link href="/policies/delivery-returns" className="hover:text-gold">
                Delivery & Returns
              </Link>
            </li>
            <li>
              <Link href="/policies/privacy" className="hover:text-gold">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/policies/terms" className="hover:text-gold">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">Contact</h2>
          <ul className="flex flex-col gap-2 text-sm text-primary-foreground/85">
            <li>Freetown, Sierra Leone</li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                WhatsApp: {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS_EMAIL}`} className="hover:text-gold">
                {BUSINESS_EMAIL}
              </a>
            </li>
            <li className="flex gap-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                Instagram
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                Facebook
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-primary-foreground/70 md:flex-row md:justify-between md:px-6">
          <p>&copy; {new Date().getFullYear()} {"Mariam's Modest Wear"}. All rights reserved.</p>
          <p>Prices shown in Sierra Leonean Leones (SLE).</p>
        </div>
      </div>
    </footer>
  )
}
