import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ContactForm } from './components/ContactForm'
import { buildMailto } from './lib/mailto'
import { contentByLocale } from './data/content'

const labels = contentByLocale.en.labels

describe('ContactForm', () => {
  it('renders labelled fields and a submit button', () => {
    render(<ContactForm email="me@example.com" labels={labels} />)
    expect(screen.getByLabelText(/your name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/your email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('builds an encoded mailto URL', () => {
    const url = buildMailto('me@example.com', 'Jane Doe', 'jane@example.com', 'Hello there')
    expect(url.startsWith('mailto:me@example.com?')).toBe(true)
    const decoded = decodeURIComponent(url)
    expect(decoded).toContain('Portfolio enquiry from Jane Doe')
    expect(decoded).toContain('jane@example.com')
    expect(decoded).toContain('Hello there')
  })

  it('rejects an invalid email without composing a message', () => {
    render(<ContactForm email="me@example.com" labels={labels} />)
    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: 'Jane' } })
    fireEvent.change(screen.getByLabelText(/your email/i), { target: { value: 'nope' } })
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello' } })
    fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i)
  })
})
