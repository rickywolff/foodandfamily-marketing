import type { Metadata } from 'next'
import HomePageContent from '@/components/home/HomePageContent'

export const metadata: Metadata = {
  title: 'Food & Family - Cook together, eat better',
  description: 'Food & Family helps families plan meals, discover recipes, and build a shared kitchen together.',
}

export default function Page() {
  return <HomePageContent />
}
