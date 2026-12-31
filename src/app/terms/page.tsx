import type { Metadata } from 'next'
import TextPage from '@/components/text-page/TextPage'
import { TERMS } from '@/lib/legal'

export const metadata: Metadata = {
  title: TERMS.title,
  description: 'The agreement for using Food & Family.',
}

export default function Page() {
  return <TextPage page={TERMS} />
}
