import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PricingPageContent from './PricingPageContent'

describe('PricingPageContent', () => {
  it('renders both pricing plans and app CTAs', () => {
    render(<PricingPageContent />)

    expect(screen.getByRole('heading', { name: 'Simple pricing for your household' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Free' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Plus' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Get started|Start free trial/ }).every((link) => link.getAttribute('href') === 'https://app.foodandfamily.app')).toBe(true)
  })
})
