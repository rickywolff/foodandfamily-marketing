import type { Metadata } from 'next'
import TextPage from '@/components/text-page/TextPage'
import { SUPPORT } from '@/lib/legal'

export const metadata: Metadata = {
  title: SUPPORT.title,
  description: 'Get help with Food & Family, or contact us.',
}

export default function Page() {
  return <TextPage page={SUPPORT} />
}
