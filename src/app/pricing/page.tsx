import type { Metadata } from 'next'
import PricingPageContent from '@/components/pricing/PricingPageContent'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, transparent pricing for Food & Family. Free to start, upgrade when your household is ready.',
}

export default function Page() {
  return <PricingPageContent />
}
