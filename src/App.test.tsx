import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('Portfolio', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.dataset.theme = 'light'
  })

  it('switches to a complete German version and remembers the choice', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /zur deutschen version wechseln/i }))
    expect(screen.getByRole('heading', { name: 'Erfahrung' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Über mich' })).toBeInTheDocument()
    expect(window.localStorage.getItem('portfolio_language')).toBe('de')
    expect(document.documentElement.lang).toBe('de')
  })

  it('shows placeholder AI project concepts', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument()
    expect(screen.getByText(/agentic document reviewer/i)).toBeInTheDocument()
    expect(screen.getByText(/privacy-safe rag assistant/i)).toBeInTheDocument()
    expect(screen.getAllByText(/concept/i).length).toBeGreaterThan(0)
  })

  it('shows verified certifications with links', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Certifications' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /verify microsoft certified: azure fundamentals/i }))
      .toHaveAttribute('href', expect.stringContaining('learn.microsoft.com'))
    expect(screen.getByRole('link', { name: /verify claude code in action/i }))
      .toHaveAttribute('href', expect.stringContaining('verify.skilljar.com'))
  })

  it('uses the Engineering Highlights heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Engineering Highlights' })).toBeInTheDocument()
    expect(screen.queryByText(/selected work/i)).not.toBeInTheDocument()
  })

  it('shows spoken language proficiencies', () => {
    render(<App />)
    expect(screen.getByText(/spoken languages/i)).toBeInTheDocument()
    expect(screen.getByText(/Bengali \(Native or bilingual\)/i)).toBeInTheDocument()
  })

  it('shows a data-use restriction in the footer', () => {
    render(<App />)
    expect(screen.getByText(/misuse/i)).toBeInTheDocument()
  })

  it('shows an AI capability map instead of the old pipeline box', () => {
    render(<App />)
    expect(screen.getAllByText(/agentic product delivery/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/llm & genai systems/i)).toBeInTheDocument()
    expect(screen.queryByText(/ingest\.doc/i)).not.toBeInTheDocument()
  })

  it('shows contact icons with a mailto link and social links', () => {
    const { container } = render(<App />)
    const mail = container.querySelector('a[href^="mailto:"]')
    expect(mail).not.toBeNull()
    expect(mail?.getAttribute('href')).toContain('azaharhossain03+portfolio@gmail.com')
    expect(screen.getByRole('link', { name: /github/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument()
  })

  it('shows technology icons alongside tags', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('li svg').length).toBeGreaterThan(5)
  })

  it('renders primary landmarks and a labelled primary navigation', () => {
    render(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /skip to content/i })).toBeInTheDocument()
  })

  it('renders every content section', () => {
    render(<App />)
    for (const name of [/about/i, /experience/i, /education/i, /engineering highlights/i, /skills/i, /contact/i]) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    }
  })

  it('switches between light and dark themes and persists the choice', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /switch to dark theme/i }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(window.localStorage.getItem('portfolio_theme')).toBe('dark')
    fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }))
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('shows the brand mark in the header and keeps the portrait in the hero', () => {
    const { container } = render(<App />)
    expect(container.querySelector('header img[src="/favicon.svg"]')).not.toBeNull()
    expect(screen.getByRole('img', { name: /portrait of azahar hossain/i })).toBeInTheDocument()
  })

  it('shows the portrait with a descriptive alt text', () => {
    render(<App />)
    expect(screen.getByRole('img', { name: /portrait of azahar hossain/i })).toBeInTheDocument()
  })

  it('renders verified public content and no old placeholders', () => {
    render(<App />)
    expect(screen.getAllByText(/Azahar Hossain/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/IBM CIC DE/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/Deloma/i)).toBeInTheDocument()
    expect(screen.getByText(/Ampada/i)).toBeInTheDocument()
    expect(screen.getByText(/Universität Duisburg-Essen/i)).toBeInTheDocument()
    expect(screen.getByText(/working student/i)).toBeInTheDocument()
    expect(screen.getByText(/intern · back end developer/i)).toBeInTheDocument()
    expect(screen.queryByText(/Senior Full-Stack Engineer/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/AI Research Engineer/i)).not.toBeInTheDocument()
  })
})
