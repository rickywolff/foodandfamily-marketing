import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Link from 'next/link'
import BrandMark from './BrandMark'
import { APP_URL, NAV_LINKS, ROUTES } from '@/lib/site'

export default function SiteHeader() {
  return (
    <Container component="header" maxWidth="lg" sx={{ py: 2 }}>
      <Stack direction="row" spacing={3} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Stack
          component={Link}
          href={ROUTES.home}
          direction="row"
          spacing={1.25}
          sx={{ alignItems: 'center', color: 'text.primary' }}
        >
          <BrandMark />
          <Typography sx={{ fontWeight: 800 }}>Food &amp; Family</Typography>
        </Stack>
        <Stack component="nav" direction="row" spacing={1} sx={{ alignItems: 'center', display: { xs: 'none', md: 'flex' } }}>
          {NAV_LINKS.map((link) => (
            <Button key={link.href} component={Link} href={link.href} color="inherit" variant="text">
              {link.label}
            </Button>
          ))}
        </Stack>
        <Button component="a" href={APP_URL} variant="contained">
          Open App
        </Button>
      </Stack>
    </Container>
  )
}
