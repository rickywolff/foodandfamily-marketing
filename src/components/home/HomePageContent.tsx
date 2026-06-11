import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import GroupsIcon from '@mui/icons-material/Groups'
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks'
import LocalDiningIcon from '@mui/icons-material/LocalDining'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Image from 'next/image'
import Link from 'next/link'
import SiteShell from '@/components/SiteShell'
import { APP_URL, FEATURE_CARDS, ROUTES } from '@/lib/site'

const icons = {
  calendar: CalendarMonthIcon,
  shopping: ShoppingBagIcon,
  auto: AutoAwesomeIcon,
  group: GroupsIcon,
  library: LibraryBooksIcon,
  cooking: LocalDiningIcon,
} as const

export default function HomePageContent() {
  return (
    <SiteShell>
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Stack spacing={4} sx={{ alignItems: 'center', textAlign: 'center' }}>
          <Chip label="Now available on Android" color="primary" />
          <Stack spacing={2} sx={{ maxWidth: 760 }}>
            <Typography component="h1" variant="h1" sx={{ color: 'text.primary', fontSize: { xs: 42, md: 64 }, fontWeight: 800, lineHeight: 1.05 }}>
              The kitchen app your whole family will actually use
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: { xs: 18, md: 20 }, lineHeight: 1.7 }}>
              Plan meals, discover recipes, generate shopping lists, and cook together all in one place built for families.
            </Typography>
          </Stack>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button component="a" href={APP_URL} variant="contained" size="large">
              Get started free
            </Button>
            <Button component={Link} href={ROUTES.pricing} variant="outlined" size="large">
              See pricing
            </Button>
          </Stack>
        </Stack>

        <Box sx={{ mt: { xs: 7, md: 9 }, border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: (theme) => theme.app.shadowRaised, overflow: 'hidden' }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', bgcolor: (theme) => theme.app.surfaceContainerHigh, borderBottom: 1, borderColor: 'divider', px: 2, py: 1.5 }}>
            <Stack direction="row" spacing={0.75}>
              {[0, 1, 2].map((dot) => (
                <Box key={dot} sx={{ bgcolor: 'divider', borderRadius: '50%', height: 12, width: 12 }} />
              ))}
            </Stack>
            <Box sx={{ bgcolor: 'background.default', borderRadius: 1, color: 'text.secondary', flex: 1, fontSize: 12, maxWidth: 320, mx: 'auto', px: 2, py: 0.75, textAlign: 'center' }}>
              app.foodandfamily.app
            </Box>
          </Stack>
          <Image
            src="/assets/screenshots/Screenshot 2026-04-17 205421.png"
            alt="Food & Family app - Home screen showing today's meals and upcoming week"
            width={1400}
            height={900}
            priority
            style={{ display: 'block', height: 'auto', width: '100%' }}
          />
        </Box>

        <Stack spacing={2} sx={{ mt: { xs: 8, md: 10 }, textAlign: 'center' }}>
          <Typography sx={{ color: 'primary.main', fontSize: 12, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase' }}>
            Everything you need
          </Typography>
          <Typography component="h2" variant="h2" sx={{ color: 'text.primary', fontSize: { xs: 32, md: 44 }, fontWeight: 800 }}>
            Built around how families actually cook
          </Typography>
        </Stack>

        <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, mt: 5 }}>
          {FEATURE_CARDS.map((feature) => {
            const Icon = icons[feature.icon]
            return (
              <Card key={feature.title} sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Box sx={{ alignItems: 'center', bgcolor: (theme) => theme.app.primaryContainer, borderRadius: 2, color: 'primary.main', display: 'flex', height: 44, justifyContent: 'center', width: 44 }}>
                    <Icon />
                  </Box>
                  <Typography component="h3" sx={{ color: 'text.primary', fontSize: 18, fontWeight: 800 }}>
                    {feature.title}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: 15, lineHeight: 1.7 }}>
                    {feature.body}
                  </Typography>
                </Stack>
              </Card>
            )
          })}
        </Box>

        <Stack spacing={2.5} sx={{ alignItems: 'center', mt: { xs: 8, md: 10 }, textAlign: 'center' }}>
          <Typography component="h2" variant="h2" sx={{ color: 'text.primary', fontSize: { xs: 32, md: 44 }, fontWeight: 800 }}>
            Start cooking together today
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>Free to get started. No credit card required.</Typography>
          <Button component="a" href={APP_URL} variant="contained" size="large">
            Create your household
          </Button>
        </Stack>
      </Container>
    </SiteShell>
  )
}
