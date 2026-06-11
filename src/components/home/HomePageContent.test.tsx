import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MuiThemeProvider from '@/components/providers/MuiThemeProvider'
import HomePageContent from './HomePageContent'

describe('HomePageContent', () => {
  it('renders the migrated hero, features, screenshot, and clean pricing CTA', () => {
    render(
      <MuiThemeProvider>
        <HomePageContent />
      </MuiThemeProvider>,
    )

    expect(screen.getByRole('heading', { name: /The kitchen app your whole family will actually use/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See pricing' })).toHaveAttribute('href', '/pricing')
    expect(screen.getByAltText(/Home screen showing today's meals/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Weekly meal planning' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cooking mode' })).toBeInTheDocument()
  })
})
