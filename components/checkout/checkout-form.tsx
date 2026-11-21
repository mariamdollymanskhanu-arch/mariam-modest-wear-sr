'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { COLLECTION_POINT, DELIVERY_ZONES, formatPrice, type PaymentMethod } from '@/lib/data'
import { useCartTotals, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const inputClass =
  'h-11 w-full rounded-sm border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive'

const SL_PHONE = /^(\+?232|0)?\s?\d{2}\s?\d{3}\s?\d{3}$/

export function CheckoutForm() {
  const router = useRouter()
  const { hydrated, customer, placeOrder } = useStore()
  const { lines, subtotal } = useCartTotals()

  const [fulfilment, setFulfilment] = useState<'delivery' | 'collection'>('delivery')
  const [zone, setZone] = useState(DELIVERY_ZONES[0].id)
  const [payment, setPayment] = useState<PaymentMethod>('mobile-money')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const selectedZone = DELIVERY_ZONES.find((z) => z.id === zone) ?? DELIVERY_ZONES[0]
  const deliveryFee = fulfilment === 'delivery' ? selectedZone.fee : 0
  const total = subtotal + deliveryFee

  if (!hydrated) {
    return <p className="mx-auto max-w-6xl px-4 py-16 text-muted-foreground">Loading checkout...</p>
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-32 text-center">
        <h1 className="font-serif text-3xl">Your bag is empty</h1>
        <Link href="/shop" className="underline underline-offset-4">
          Continue shopping
        </Link>
      </div>
    )
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const address = String(data.get('address') ?? '').trim()
    const notes = String(data.get('notes') ?? '').trim()

    const next: Record<string, string> = {}
    if (name.length < 2) next.name = 'Please enter your full name.'
    if (!SL_PHONE.test(phone)) next.phone = 'Please enter a valid Sierra Leone phone number, e.g. 076 123 456.'
    if (email && !/^\S+@\S+\.\S+$/.test(email)) next.email = 'Please enter a valid email address.'
    if (fulfilment === 'delivery' && address.length < 5) next.address = 'Please enter your delivery address.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSubmitting(true)
    const order = placeOrder({
      customer: { name, phone, email: email || undefined },
      fulfilment,
      address: fulfilment === 'delivery' ? address : undefined,
      zone: fulfilment === 'delivery' ? selectedZone.name : undefined,
      deliveryFee,
      paymentMethod: payment,
      items: lines.map(({ item, product }) => ({
        ...item,
        name: product.name,
        price: product.price,
        image: product.image,
      })),
      subtotal,
      total,
      notes: notes || undefined,
    })
    router.push(`/order/${order.id}`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <h1 className="mb-10 font-serif text-4xl font-medium md:text-5xl">Checkout</h1>
      <form onSubmit={onSubmit} noValidate className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-10">
          <fieldset className="flex flex-col gap-4">
            <legend className="mb-4 font-serif text-2xl">Your details</legend>
            <Field label="Full name" name="name" error={errors.name} defaultValue={customer?.name} autoComplete="name" />
            <Field
              label="Phone number"
              name="phone"
              type="tel"
              error={errors.phone}
              defaultValue={customer?.phone}
              autoComplete="tel"
              hint="We will contact you on this number about your order."
            />
            <Field
              label="Email (optional)"
              name="email"
              type="email"
              error={errors.email}
              defaultValue={customer?.email}
              autoComplete="email"
            />
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="mb-4 font-serif text-2xl">Delivery or collection</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <Choice
                name="fulfilment"
                checked={fulfilment === 'delivery'}
                onChange={() => setFulfilment('delivery')}
                title="Home delivery"
                text="Freetown and provinces"
              />
              <Choice
                name="fulfilment"
                checked={fulfilment === 'collection'}
                onChange={() => setFulfilment('collection')}
                title="Collect in Freetown"
                text="Free"
              />
            </div>
            {fulfilment === 'delivery' ? (
              <>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium">Delivery area</span>
                  <select value={zone} onChange={(e) => setZone(e.target.value)} className={inputClass}>
                    {DELIVERY_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name} ({formatPrice(z.fee)}, {z.eta})
                      </option>
                    ))}
                  </select>
                </label>
                <Field
                  label="Delivery address"
                  name="address"
                  error={errors.address}
                  autoComplete="street-address"
                  hint="Street, area and a nearby landmark to help our rider find you."
                />
              </>
            ) : (
              <p className="rounded-md bg-muted p-4 text-sm leading-relaxed">
                Collect from <strong className="font-medium">{COLLECTION_POINT}</strong>. We will message you when
                your order is ready.
              </p>
            )}
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="mb-4 font-serif text-2xl">Payment</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <Choice
                name="payment"
                checked={payment === 'mobile-money'}
                onChange={() => setPayment('mobile-money')}
                title="Mobile money"
                text="Orange Money or Africell Money"
              />
              <Choice
                name="payment"
                checked={payment === 'pay-on-delivery'}
                onChange={() => setPayment('pay-on-delivery')}
                title={fulfilment === 'delivery' ? 'Pay on delivery' : 'Pay on collection'}
                text="Cash or mobile money"
              />
            </div>
            {payment === 'mobile-money' && (
              <p className="rounded-md bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
                After placing your order you will receive payment instructions. Your order is confirmed once payment
                is received.
              </p>
            )}
          </fieldset>

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Order notes (optional)</span>
            <textarea name="notes" rows={3} className={cn(inputClass, 'h-auto py-2')} />
          </label>
        </div>

        <aside className="h-fit rounded-md border border-border bg-card p-6 lg:sticky lg:top-40">
          <h2 className="mb-4 font-serif text-2xl">Order Summary</h2>
          <ul className="flex flex-col gap-4 border-b border-border pb-4">
            {lines.map(({ item, product, lineTotal }) => (
              <li key={`${item.productId}-${item.size}-${item.colour}`} className="flex gap-3 text-sm">
                <div className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden rounded-sm bg-muted">
                  <Image src={product.image || '/placeholder.svg'} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{product.name}</p>
                  <p className="text-muted-foreground">
                    {item.colour} &middot; {item.size} &middot; Qty {item.quantity}
                  </p>
                </div>
                <p>{formatPrice(lineTotal)}</p>
              </li>
            ))}
          </ul>
          <dl className="flex flex-col gap-3 py-4 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>{fulfilment === 'delivery' ? `Delivery (${selectedZone.name})` : 'Collection'}</dt>
              <dd>{deliveryFee ? formatPrice(deliveryFee) : 'Free'}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            disabled={submitting}
            className="flex h-12 w-full items-center justify-center rounded-sm bg-primary text-sm font-medium uppercase tracking-widest text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            {submitting ? 'Placing order...' : 'Place order'}
          </button>
          {Object.keys(errors).length > 0 && (
            <p role="alert" className="mt-3 text-sm text-destructive">
              Please correct the highlighted fields.
            </p>
          )}
        </aside>
      </form>
    </div>
  )
}

function Field({
  label,
  name,
  error,
  hint,
  type = 'text',
  defaultValue,
  autoComplete,
}: {
  label: string
  name: string
  error?: string
  hint?: string
  type?: string
  defaultValue?: string
  autoComplete?: string
}) {
  const id = `field-${name}`
  return (
    <div className="flex flex-col gap-1.5 text-sm">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={inputClass}
      />
      {error ? (
        <p id={`${id}-error`} className="text-destructive">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

function Choice({
  name,
  checked,
  onChange,
  title,
  text,
}: {
  name: string
  checked: boolean
  onChange: () => void
  title: string
  text: string
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors',
        checked ? 'border-primary bg-card' : 'border-input hover:border-primary/50',
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="mt-1 size-4 accent-primary" />
      <span>
        <span className="block text-sm font-medium">{title}</span>
        <span className="block text-xs text-muted-foreground">{text}</span>
      </span>
    </label>
  )
}
