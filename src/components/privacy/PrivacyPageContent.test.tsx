import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PrivacyPageContent from './PrivacyPageContent'

describe('PrivacyPageContent', () => {
  it('renders the policy sections and contact email', () => {
    render(<PrivacyPageContent />)

    expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeInTheDocument()
    expect(screen.getByText('Last updated: April 17, 2026')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '1. Information we collect' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '9. Contact' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'hello@foodandfamily.app' })[0]).toHaveAttribute('href', 'mailto:hello@foodandfamily.app')
  })
})
