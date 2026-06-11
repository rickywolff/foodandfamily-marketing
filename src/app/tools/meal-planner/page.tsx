import type { Metadata } from 'next'
import MealPlannerTool from '@/components/tools/MealPlannerTool'

export const metadata: Metadata = {
  title: 'Free Meal Planner',
  description: 'Build a simple weekly family meal plan with this free Food & Family tool.',
}

export default function Page() {
  return <MealPlannerTool />
}
