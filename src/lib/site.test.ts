import { describe, expect, it } from 'vitest'
import {
  APP_URL,
  FEATURE_CARDS,
  FOOTER_LINKS,
  NAV_LINKS,
  PRICING_PLANS,
  PRIVACY_SECTIONS,
  ROUTES,
} from './site'

describe('site constants', () => {
  it('uses clean internal routes without .html suffixes', () => {
    const routeValues = Object.values(ROUTES)
    expect(routeValues).toContain('/pricing')
    expect(routeValues).toContain('/privacy')
    expect(routeValues).toContain('/tools/meal-planner')
    expect(routeValues.every((route) => !route.endsWith('.html'))).toBe(true)
    expect(NAV_LINKS.every((link) => !link.href.endsWith('.html'))).toBe(true)
    expect(FOOTER_LINKS.every((link) => !link.href.endsWith('.html'))).toBe(true)
  })

  it('keeps app CTAs on the product subdomain', () => {
    expect(APP_URL).toBe('https://app.foodandfamily.app')
  })

  it('preserves the core marketing content from the static site', () => {
    expect(FEATURE_CARDS.map((card) => card.title)).toEqual([
      'Weekly meal planning',
      'Smart shopping list',
      'AI recipe generation',
      'Shared household',
      'Recipe library',
      'Cooking mode',
    ])
    expect(PRICING_PLANS.map((plan) => plan.name)).toEqual(['Free', 'Plus'])
    expect(PRIVACY_SECTIONS).toHaveLength(9)
  })
})
