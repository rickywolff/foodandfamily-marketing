import { describe, expect, it } from 'vitest'
import { buildMealPlan, type MealPlannerInput } from './meal-planner'

describe('buildMealPlan', () => {
  it('returns seven meals tailored to household size and preference', () => {
    const input: MealPlannerInput = {
      householdSize: 4,
      preference: 'balanced',
      maxMinutes: 30,
    }

    const plan = buildMealPlan(input)

    expect(plan).toHaveLength(7)
    expect(plan[0]).toMatchObject({
      day: 'Monday',
      servings: 4,
    })
    expect(plan.every((meal) => meal.minutes <= 30)).toBe(true)
  })

  it('uses vegetarian meals when requested', () => {
    const plan = buildMealPlan({ householdSize: 2, preference: 'vegetarian', maxMinutes: 45 })

    expect(plan.every((meal) => meal.tags.includes('vegetarian'))).toBe(true)
  })
})
