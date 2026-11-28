import { useState, type FormEvent } from 'react'
import type { Labels } from '@/data/content'
import { buildMailto } from '@/lib/mailto'

const fieldClass =
  'mt-2 w-full rounded-lg border border-line bg-panel px-4 py-3 text-sm text-text placeholder:text-muted focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/25'

type ContactFormProps = {
  email: string
  labels: Labels
}

export function ContactForm({ email, labels }: ContactFormProps) {
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) {
      setError(labels.errorName)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from.trim())) {
      setError(labels.errorEmail)
      return
    }
    if (!message.trim()) {
      setError(labels.errorMessage)
      return
    }
    if (!email) {
      setError(labels.errorNoEmail)
      return
    }
    setError('')
    window.location.href = buildMailto(email, name.trim(), from.trim(), message.trim(), labels.mailSubjectPrefix)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="contact-name" className="font-mono text-[11px] uppercase tracking-widest text-muted">
          {labels.formName}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Jane Doe"
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="font-mono text-[11px] uppercase tracking-widest text-muted">
          {labels.formEmail}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={from}
          onChange={(event) => setFrom(event.target.value)}
          placeholder="jane@example.com"
          className={fieldClass}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className="font-mono text-[11px] uppercase tracking-widest text-muted">
          {labels.formMessage}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="…"
          className={fieldClass}
        />
      </div>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary px-5 py-3 text-sm">
          {labels.formSubmit}
        </button>
        <p aria-live="polite" className="font-mono text-[11px] text-muted">{labels.formHint}</p>
      </div>
      {error && (
        <p role="alert" className="sm:col-span-2 text-sm font-medium text-red-700">{error}</p>
      )}
    </form>
  )
}
