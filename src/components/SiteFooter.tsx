import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { FOOTER_LINKS } from '@/lib/site'

export default function SiteFooter() {
  return (
    <Container component="footer" maxWidth="lg" sx={{ borderTop: 1, borderColor: 'divider', mt: 8, py: 4 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between' }}>
        <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
          &copy; 2026 Food &amp; Family. All rights reserved.
        </Typography>
        <Stack direction="row" useFlexGap sx={{ columnGap: 3, rowGap: 1, flexWrap: 'wrap' }}>
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              sx={{ color: 'text.secondary', fontSize: 14, fontWeight: 600 }}
            >
              {link.label}
            </Link>
          ))}
        </Stack>
      </Stack>
    </Container>
  )
}
