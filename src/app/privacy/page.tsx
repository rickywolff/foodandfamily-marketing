import type { Metadata } from 'next'
import TextPage from '@/components/text-page/TextPage'
import { PRIVACY } from '@/lib/legal'

export const metadata: Metadata = {
  title: PRIVACY.title,
  description: 'What Food & Family keeps, why, and what you can do about it.',
}

export default function Page() {
  return <TextPage page={PRIVACY} />
}
