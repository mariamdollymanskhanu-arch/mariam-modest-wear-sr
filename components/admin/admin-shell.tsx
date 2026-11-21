'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { LayoutDashboard, LogOut, Package, ShoppingBag, Store, Users } from 'lucide-react'
import { useStore } from '@/lib/store'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'

const DEMO_PASSCODE = 'mariam2026'

const NAV = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/customers', label: 'Customers', icon: Users },
]

function AdminLogin() {
  const { setAdminSignedIn } = useStore()
  const [error, setError] = useState('')

  return (
    <main className="flex min-h-svh items-center justify-center bg-primary px-4">
      <form
        className="flex w-full max-w-sm flex-col gap-4 rounded-md bg-card p-8"
        onSubmit={(e) => {
          e.preventDefault()
          const code = String(new FormData(e.currentTarget).get('passcode') ?? '')
          if (code === DEMO_PASSCODE) setAdminSignedIn(true)
          else setError('Incorrect passcode.')
        }}
      >
        <Logo />
        <h1 className="mt-2 font-serif text-3xl">Administrator login</h1>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Passcode</span>
          <input
            name="passcode"
            type="password"
            autoComplete="current-password"
            className="h-11 rounded-sm border border-input bg-background px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <p role="alert" className="min-h-5 text-sm text-destructive">
          {error}
        </p>
        <button
          type="submit"
          className="h-11 rounded-sm bg-primary text-sm font-medium uppercase tracking-widest text-primary-foreground"
        >
          Sign in
        </button>
        <p className="text-xs text-muted-foreground">
          Demo passcode: <code className="font-mono">{DEMO_PASSCODE}</code>
        </p>
      </form>
    </main>
  )
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { hydrated, adminSignedIn, setAdminSignedIn } = useStore()
  const pathname = usePathname()

  if (!hydrated) return <p className="p-8 text-muted-foreground">Loading...</p>
  if (!adminSignedIn) return <AdminLogin />

  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-6 bg-primary p-4 text-primary-foreground md:sticky md:top-0 md:h-svh md:w-60 md:p-6">
        <div className="flex items-center justify-between md:block">
          <p className="font-serif text-xl">
            {"Mariam's"} <span className="text-gold">Admin</span>
          </p>
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto md:flex-col">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = href === '/admin' ? pathname === href : pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex shrink-0 items-center gap-3 rounded-sm px-3 py-2 text-sm',
                  active ? 'bg-gold text-primary' : 'text-primary-foreground/80 hover:bg-white/10',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </Link>
            )
          })}
        </nav>
        <div className="mt-auto hidden flex-col gap-1 md:flex">
          <Link href="/" className="flex items-center gap-3 rounded-sm px-3 py-2 text-sm text-primary-foreground/80 hover:bg-white/10">
            <Store className="size-4" aria-hidden="true" />
            View store
          </Link>
          <button
            type="button"
            onClick={() => setAdminSignedIn(false)}
            className="flex items-center gap-3 rounded-sm px-3 py-2 text-left text-sm text-primary-foreground/80 hover:bg-white/10"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 bg-background p-4 md:p-8">{children}</main>
    </div>
  )
}
