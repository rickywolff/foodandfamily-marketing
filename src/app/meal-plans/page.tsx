import type { Metadata } from 'next'
import SeoIndexPage from '@/components/seo/SeoIndexPage'

export const metadata: Metadata = {
  title: 'Meal Plans',
  description: 'Weekly meal plan ideas for families and households.',
}

export default function Page() {
  return <SeoIndexPage kind="mealPlans" />
}
