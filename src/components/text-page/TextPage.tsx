import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import SiteShell from '@/components/SiteShell'
import type { TextPageCopy } from '@/lib/legal'

/** Turns [words](address) into a link. */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    return link ? <Link key={index} href={link[2]} sx={{ overflowWrap: 'anywhere' }}>{link[1]}</Link> : part
  })
}

const textStyle = { color: 'text.secondary', fontSize: 16, lineHeight: 1.8 }

export default function TextPage({ page }: { page: TextPageCopy }) {
  return (
    <SiteShell>
      <Container component="article" maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography component="h1" variant="h1" sx={{ color: 'text.primary', fontSize: { xs: 36, md: 46 }, fontWeight: 800, mb: 1 }}>
          {page.title}
        </Typography>
        {page.updated && (
          <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>Last updated: {page.updated}</Typography>
        )}
        <Typography sx={{ ...textStyle, mt: 3, mb: 5 }}>{withLinks(page.intro)}</Typography>

        <Stack spacing={4}>
          {page.sections.map((section) => (
            <Stack key={section.title} component="section" spacing={1.25}>
              <Typography component="h2" sx={{ color: 'text.primary', fontSize: 20, fontWeight: 800 }}>
                {section.title}
              </Typography>
              {section.body.map((item) =>
                typeof item === 'string' ? (
                  <Typography key={item} sx={textStyle}>{withLinks(item)}</Typography>
                ) : (
                  <Stack key={item[0]} component="ul" spacing={1} sx={{ m: 0, pl: 2.5 }}>
                    {item.map((line) => (
                      <Typography key={line} component="li" sx={textStyle}>{withLinks(line)}</Typography>
                    ))}
                  </Stack>
                ),
              )}
            </Stack>
          ))}
        </Stack>
      </Container>
    </SiteShell>
  )
}
