import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

describe('global CSS', () => {
  it('does not override MUI anchor button colors', () => {
    const css = readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8')

    expect(css).not.toMatch(/\ba\s*\{[^}]*\bcolor\s*:\s*inherit\b/i)
  })
})
