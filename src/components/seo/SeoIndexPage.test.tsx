import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SeoIndexPage from './SeoIndexPage'

describe('SeoIndexPage', () => {
  it('renders recipe SEO index content', () => {
    render(<SeoIndexPage kind="recipes" />)

    expect(screen.getByRole('heading', { name: /Family recipes built for real weeknights/i })).toBeInTheDocument()
    expect(screen.getByText('One-pan lemon chicken and rice')).toBeInTheDocument()
  })

  it('renders meal-plan SEO index content', () => {
    render(<SeoIndexPage kind="mealPlans" />)

    expect(screen.getByRole('heading', { name: /Weekly meal plans families can actually follow/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Plan your week' })).toHaveAttribute('href', 'https://app.foodandfamily.app')
  })
})
