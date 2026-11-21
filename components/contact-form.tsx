'use client'

import { useState } from 'react'
import { whatsappLink } from '@/lib/data'

const inputClass =
  'w-full rounded-sm border border-input bg-background px-3 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function ContactForm() {
  const [error, setError] = useState('')

  return (
    <form
      className="flex flex-col gap-4 rounded-md border border-border bg-card p-6 md:p-8"
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        const name = String(data.get('name') ?? '').trim()
        const message = String(data.get('message') ?? '').trim()
        if (!name || message.length < 5) {
          setError('Please enter your name and a message.')
          return
        }
        setError('')
        window.open(whatsappLink(`Hello, my name is ${name}. ${message}`), '_blank', 'noopener,noreferrer')
      }}
    >
      <h2 className="font-serif text-2xl">Send us a message</h2>
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Your name</span>
        <input name="name" autoComplete="name" className={inputClass} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Message</span>
        <textarea name="message" rows={5} className={inputClass} />
      </label>
      <p role="alert" className="min-h-5 text-sm text-destructive">
        {error}
      </p>
      <button
        type="submit"
        className="h-12 rounded-sm bg-primary text-sm font-medium uppercase tracking-widest text-primary-foreground"
      >
        Send via WhatsApp
      </button>
    </form>
  )
}
