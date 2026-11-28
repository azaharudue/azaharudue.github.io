import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('Homepage', () => {
  it('loads without crashing', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /portfolio/i })).toBeInTheDocument()
  })
})
