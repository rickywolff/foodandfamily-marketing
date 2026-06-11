import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import SiteShell from './SiteShell'

describe('SiteShell', () => {
  beforeEach(() => {
    document.cookie = 'ff_cookie_consent=; Max-Age=0; path=/'
  })

  it('renders clean navigation links and app CTA', () => {
    render(
      <SiteShell>
        <h1>Page content</h1>
      </SiteShell>,
    )

    expect(screen.getByRole('link', { name: /Food & Family/i })).toHaveAttribute('href', '/')
    expect(screen.getAllByRole('link', { name: 'Pricing' })[0]).toHaveAttribute('href', '/pricing')
    expect(screen.getAllByRole('link', { name: 'Open App' })[0]).toHaveAttribute('href', 'https://app.foodandfamily.app')
    expect(screen.queryByRole('link', { name: /pricing.html/i })).not.toBeInTheDocument()
  })

  it('stores cookie consent when accepted', () => {
    render(
      <SiteShell>
        <h1>Page content</h1>
      </SiteShell>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Accept cookies' }))

    expect(document.cookie).toContain('ff_cookie_consent=accepted')
    expect(screen.queryByText(/We use cookies/i)).not.toBeInTheDocument()
  })

  it('stores cookie consent when declined', () => {
    render(
      <SiteShell>
        <h1>Page content</h1>
      </SiteShell>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Decline cookies' }))

    expect(document.cookie).toContain('ff_cookie_consent=declined')
    expect(screen.queryByText(/We use cookies/i)).not.toBeInTheDocument()
  })
})
