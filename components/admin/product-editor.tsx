'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { CATEGORIES, type Product } from '@/lib/data'
import { useStore } from '@/lib/store'

const inputClass =
  'h-10 w-full rounded-sm border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring'
const MAX_IMAGE_BYTES = 1_500_000

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const splitList = (s: string) =>
  s
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium">{label}</span>
      {children}
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </label>
  )
}

export function ProductEditor({ id }: { id: string | null }) {
  const { products, upsertProduct, deleteProduct, hydrated } = useStore()
  const router = useRouter()
  const existing = id ? products.find((p) => p.id === id) : undefined
  const [image, setImage] = useState<string | null>(null)
  const [error, setError] = useState('')

  if (id && !existing) {
    return hydrated ? (
      <p>
        Product not found.{' '}
        <Link href="/admin/products" className="underline">
          Back to products
        </Link>
      </p>
    ) : null
  }

  const currentImage = image ?? existing?.image ?? ''

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <Link href="/admin/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All products
      </Link>
      <h1 className="font-serif text-3xl font-medium md:text-4xl">{existing ? `Edit ${existing.name}` : 'Add product'}</h1>

      <form
        key={existing?.id ?? 'new'}
        className="grid gap-5 rounded-md border border-border bg-card p-5 md:grid-cols-2 md:p-6"
        onSubmit={(e) => {
          e.preventDefault()
          const d = new FormData(e.currentTarget)
          const name = String(d.get('name') ?? '').trim()
          const price = Number(d.get('price'))
          const stock = Number(d.get('stock'))
          const sizes = splitList(String(d.get('sizes') ?? ''))
          const colours = splitList(String(d.get('colours') ?? ''))
          if (!name || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
            setError('Please enter a name, a price above zero and a whole-number stock quantity.')
            return
          }
          if (!sizes.length || !colours.length) {
            setError('Please add at least one size and one colour.')
            return
          }
          if (!currentImage) {
            setError('Please upload a product photograph.')
            return
          }
          const product: Product = {
            id: existing?.id ?? `p-${Date.now()}`,
            slug: existing?.slug ?? `${slugify(name)}-${Date.now().toString().slice(-4)}`,
            name,
            category: String(d.get('category')),
            price,
            stock,
            sizes,
            colours,
            description: String(d.get('description') ?? '').trim(),
            material: String(d.get('material') ?? '').trim(),
            care: String(d.get('care') ?? '').trim(),
            image: currentImage,
            active: d.get('active') === 'on',
            isNew: d.get('isNew') === 'on',
            isPopular: d.get('isPopular') === 'on',
            isFeatured: d.get('isFeatured') === 'on',
          }
          upsertProduct(product)
          router.push('/admin/products')
        }}
      >
        <div className="flex flex-col gap-3 md:col-span-2 md:flex-row md:items-end">
          <div className="relative aspect-[3/4] w-28 shrink-0 overflow-hidden rounded-sm bg-muted">
            {currentImage && <Image src={currentImage} alt="Product photograph preview" fill sizes="112px" className="object-cover" />}
          </div>
          <Field label="Product photograph" hint="JPG or PNG, under 1.5 MB.">
            <input
              type="file"
              accept="image/*"
              className="text-sm file:mr-3 file:rounded-sm file:border-0 file:bg-primary file:px-3 file:py-2 file:text-primary-foreground"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                if (file.size > MAX_IMAGE_BYTES) {
                  setError('That image is too large. Please choose one under 1.5 MB.')
                  return
                }
                const reader = new FileReader()
                reader.onload = () => setImage(String(reader.result))
                reader.readAsDataURL(file)
              }}
            />
          </Field>
        </div>

        <Field label="Product name">
          <input name="name" defaultValue={existing?.name} required className={inputClass} />
        </Field>
        <Field label="Category">
          <select name="category" defaultValue={existing?.category ?? CATEGORIES[0].slug} className={inputClass}>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Price (SLE)">
          <input name="price" type="number" min={1} step="any" defaultValue={existing?.price} required className={inputClass} />
        </Field>
        <Field label="Stock quantity" hint="Set to 0 to mark as sold out.">
          <input name="stock" type="number" min={0} step={1} defaultValue={existing?.stock ?? 0} required className={inputClass} />
        </Field>
        <Field label="Sizes" hint="Comma separated, e.g. S, M, L, XL">
          <input name="sizes" defaultValue={existing?.sizes.join(', ')} className={inputClass} />
        </Field>
        <Field label="Colours" hint="Comma separated, e.g. Black, Navy">
          <input name="colours" defaultValue={existing?.colours.join(', ')} className={inputClass} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Description">
            <textarea
              name="description"
              rows={4}
              defaultValue={existing?.description}
              className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </Field>
        </div>
        <Field label="Material">
          <input name="material" defaultValue={existing?.material} className={inputClass} />
        </Field>
        <Field label="Care instructions">
          <input name="care" defaultValue={existing?.care} className={inputClass} />
        </Field>

        <fieldset className="flex flex-wrap gap-x-6 gap-y-3 text-sm md:col-span-2">
          <legend className="mb-2 font-medium">Visibility</legend>
          {(
            [
              ['active', 'Listed on store', existing?.active ?? true],
              ['isNew', 'New arrival', existing?.isNew],
              ['isPopular', 'Popular', existing?.isPopular],
              ['isFeatured', 'Featured', existing?.isFeatured],
            ] as const
          ).map(([name, label, checked]) => (
            <label key={name} className="inline-flex items-center gap-2">
              <input type="checkbox" name={name} defaultChecked={Boolean(checked)} className="size-4 accent-primary" />
              {label}
            </label>
          ))}
        </fieldset>

        <p role="alert" className="min-h-5 text-sm text-destructive md:col-span-2">
          {error}
        </p>

        <div className="flex flex-wrap gap-3 md:col-span-2">
          <button type="submit" className="h-11 rounded-sm bg-primary px-6 text-sm font-medium uppercase tracking-widest text-primary-foreground">
            Save product
          </button>
          {existing && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm(`Delete ${existing.name}? This cannot be undone.`)) {
                  deleteProduct(existing.id)
                  router.push('/admin/products')
                }
              }}
              className="h-11 rounded-sm border border-destructive px-6 text-sm font-medium text-destructive"
            >
              Delete
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
