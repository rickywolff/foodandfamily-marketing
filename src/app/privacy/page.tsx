import type { Metadata } from 'next'
import PrivacyPageContent from '@/components/privacy/PrivacyPageContent'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Food & Family.',
}

export default function Page() {
  return <PrivacyPageContent />
}
