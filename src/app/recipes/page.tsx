import type { Metadata } from 'next'
import SeoIndexPage from '@/components/seo/SeoIndexPage'

export const metadata: Metadata = {
  title: 'Family Recipes',
  description: 'Family recipe ideas from Food & Family for real weeknight cooking.',
}

export default function Page() {
  return <SeoIndexPage kind="recipes" />
}
