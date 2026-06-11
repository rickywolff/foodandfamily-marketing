import { describe, expect, it } from 'vitest'
import muiTheme from './mui-theme'

describe('muiTheme', () => {
  it('uses the Food & Family MD3-inspired core tokens', () => {
    expect(muiTheme.palette.primary.main).toBe('#2F5F54')
    expect(muiTheme.palette.secondary.main).toBe('#C4856A')
    expect(muiTheme.palette.background.default).toBe('#F8F6F3')
    expect(muiTheme.shape.borderRadius).toBe(8)
  })

  it('keeps marketing buttons rounded and non-uppercase', () => {
    const root = muiTheme.components?.MuiButton?.styleOverrides?.root
    expect(root).toBeDefined()
    expect(muiTheme.typography.button?.textTransform).toBe('none')
  })
})
