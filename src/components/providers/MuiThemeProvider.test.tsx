import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MuiThemeProvider from './MuiThemeProvider'

describe('MuiThemeProvider', () => {
  it('renders children inside the MUI provider', () => {
    render(
      <MuiThemeProvider>
        <button type="button">Inside provider</button>
      </MuiThemeProvider>,
    )

    expect(screen.getByRole('button', { name: 'Inside provider' })).toBeInTheDocument()
  })
})
