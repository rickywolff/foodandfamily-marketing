export type MealPreference = 'balanced' | 'vegetarian' | 'kid-friendly'

export type MealPlannerInput = {
  householdSize: number
  preference: MealPreference
  maxMinutes: number
}

export type PlannedMeal = {
  day: string
  title: string
  minutes: number
  servings: number
  tags: string[]
  shoppingHint: string
}

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const

const meals: Array<Omit<PlannedMeal, 'day' | 'servings'>> = [
  { title: 'One-pan lemon chicken and rice', minutes: 30, tags: ['balanced', 'kid-friendly'], shoppingHint: 'Chicken thighs, rice, lemon, peas' },
  { title: 'Veggie pasta with hidden lentils', minutes: 25, tags: ['vegetarian', 'kid-friendly'], shoppingHint: 'Pasta, red lentils, tomato sauce, carrots' },
  { title: 'Build-your-own taco bowls', minutes: 30, tags: ['balanced', 'kid-friendly'], shoppingHint: 'Beans, rice, peppers, corn, avocado' },
  { title: 'Sheet-pan gnocchi and vegetables', minutes: 25, tags: ['vegetarian'], shoppingHint: 'Gnocchi, zucchini, tomatoes, mozzarella' },
  { title: 'Salmon tray bake with potatoes', minutes: 35, tags: ['balanced'], shoppingHint: 'Salmon, potatoes, green beans, yogurt' },
  { title: 'Breakfast-for-dinner egg muffins', minutes: 30, tags: ['vegetarian', 'kid-friendly'], shoppingHint: 'Eggs, spinach, cheese, toast' },
  { title: 'Turkey meatball pita pockets', minutes: 30, tags: ['balanced', 'kid-friendly'], shoppingHint: 'Turkey mince, pita, cucumber, yogurt' },
  { title: 'Chickpea curry with naan', minutes: 35, tags: ['vegetarian'], shoppingHint: 'Chickpeas, coconut milk, curry paste, naan' },
]

function clampHouseholdSize(size: number) {
  if (!Number.isFinite(size)) return 4
  return Math.min(10, Math.max(1, Math.round(size)))
}

function clampMinutes(minutes: number) {
  if (!Number.isFinite(minutes)) return 30
  return Math.min(60, Math.max(20, Math.round(minutes)))
}

export function buildMealPlan(input: MealPlannerInput): PlannedMeal[] {
  const householdSize = clampHouseholdSize(input.householdSize)
  const maxMinutes = clampMinutes(input.maxMinutes)
  const preferred = meals.filter((meal) => meal.tags.includes(input.preference) && meal.minutes <= maxMinutes)
  const fallback = meals.filter((meal) => meal.minutes <= maxMinutes)
  const pool = preferred.length >= 3 ? preferred : fallback

  return days.map((day, index) => {
    const meal = pool[index % pool.length]
    return {
      ...meal,
      day,
      servings: householdSize,
    }
  })
}
