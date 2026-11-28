import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('Portfolio', () => {
  beforeEach(() => {
    window.localStorage.clear()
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
    for (const name of [/about/i, /experience/i, /education/i, /selected work/i, /skills/i, /contact/i]) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    }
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
