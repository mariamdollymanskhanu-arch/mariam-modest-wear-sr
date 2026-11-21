'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { CATEGORIES } from '@/lib/data'
import { useCartTotals, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/logo'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop All' },
  ...CATEGORIES.map((c) => ({ href: `/shop/${c.slug}`, label: c.navLabel })),
  { href: '/contact', label: 'Contact Us' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { count } = useCartTotals()
  const { hydrated, customer } = useStore()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  function onSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="bg-primary px-4 py-2 text-center text-xs tracking-wide text-primary-foreground">
        Delivery across Sierra Leone &middot; Collection available in Freetown
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 md:px-6">
        <button
          type="button"
          className="-ml-2 rounded-md p-2 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <Link href="/" className="shrink-0" aria-label="Mariam's Modest Wear home">
          <Logo />
        </Link>

        <form onSubmit={onSearch} role="search" className="ml-auto hidden max-w-xs flex-1 md:flex">
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="site-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search abayas, hijabs..."
              className="h-10 w-full rounded-full border border-input bg-card pl-9 pr-4 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <Link
            href="/account"
            className="flex items-center gap-2 rounded-md p-2 text-sm hover:bg-muted"
            aria-label={hydrated && customer ? `My account (${customer.name})` : 'Sign in or create account'}
          >
            <User className="size-5" />
            <span className="hidden xl:inline">
              {hydrated && customer ? customer.name.split(' ')[0] : 'Account'}
            </span>
          </Link>
          <Link
            href="/cart"
            className="relative flex items-center rounded-md p-2 hover:bg-muted"
            aria-label={`Shopping bag, ${hydrated ? count : 0} items`}
          >
            <ShoppingBag className="size-5" />
            {hydrated && count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-gold text-[11px] font-semibold text-primary">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      <nav aria-label="Main" className="hidden border-t border-border lg:block">
        <ul className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-6 py-3 text-sm">
          {NAV.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'whitespace-nowrap border-b border-transparent pb-0.5 tracking-wide transition-colors hover:border-gold',
                    active && 'border-gold font-medium',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <form onSubmit={onSearch} role="search" className="px-4 pt-4 md:hidden">
            <label htmlFor="mobile-search" className="sr-only">
              Search products
            </label>
            <input
              id="mobile-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              className="h-11 w-full rounded-full border border-input bg-card px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </form>
          <ul className="flex flex-col px-4 py-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-3 text-base last:border-0"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
