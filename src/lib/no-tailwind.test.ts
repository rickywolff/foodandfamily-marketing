import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('Tailwind removal', () => {
  it('does not keep Tailwind in package dependencies or scripts', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
      dependencies?: Record<string, string>
      devDependencies?: Record<string, string>
      scripts?: Record<string, string>
    }
    const allDeps = {
      ...pkg.dependencies,
      ...pkg.devDependencies,
    }

    expect(allDeps.tailwindcss).toBeUndefined()
    expect(JSON.stringify(pkg.scripts ?? {})).not.toContain('tailwind')
  })

  it('removes legacy static html and Tailwind files', () => {
    expect(existsSync('index.html')).toBe(false)
    expect(existsSync('pricing.html')).toBe(false)
    expect(existsSync('privacy.html')).toBe(false)
    expect(existsSync('input.css')).toBe(false)
    expect(existsSync('output.css')).toBe(false)
    expect(existsSync('tailwind.config.js')).toBe(false)
    expect(existsSync('cookie.js')).toBe(false)
  })
})
