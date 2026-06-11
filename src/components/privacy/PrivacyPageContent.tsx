import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import SiteShell from '@/components/SiteShell'
import { PRIVACY_SECTIONS } from '@/lib/site'

const CONTACT_EMAIL = 'hello@foodandfamily.app'

function ParagraphWithEmail({ paragraph }: { paragraph: string }) {
  if (!paragraph.includes(CONTACT_EMAIL)) {
    return <>{paragraph}</>
  }

  const [before, after] = paragraph.split(CONTACT_EMAIL)
  return (
    <>
      {before}
      <Link href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Link>
      {after}
    </>
  )
}

export default function PrivacyPageContent() {
  return (
    <SiteShell>
      <Container component="article" maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography component="h1" variant="h1" sx={{ color: 'text.primary', fontSize: { xs: 36, md: 46 }, fontWeight: 800, mb: 1 }}>
          Privacy Policy
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 14, mb: 6 }}>
          Last updated: April 17, 2026
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.8, mb: 4 }}>
          Food &amp; Family (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This policy explains what data we collect, how we use it, and your rights.
        </Typography>

        <Stack spacing={4}>
          {PRIVACY_SECTIONS.map((section) => (
            <Stack key={section.title} spacing={1.25}>
              <Typography component="h2" sx={{ color: 'text.primary', fontSize: 18, fontWeight: 800 }}>
                {section.title}
              </Typography>
              {section.body.map((paragraph) => (
                <Typography key={paragraph} sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.8 }}>
                  <ParagraphWithEmail paragraph={paragraph} />
                </Typography>
              ))}
            </Stack>
          ))}
        </Stack>
      </Container>
    </SiteShell>
  )
}
