import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import SiteShell from '@/components/SiteShell'
import { APP_URL, PRICING_PLANS } from '@/lib/site'

export default function PricingPageContent() {
  return (
    <SiteShell>
      <Container maxWidth="md" sx={{ py: { xs: 7, md: 10 } }}>
        <Stack spacing={2} sx={{ alignItems: 'center', mb: 6, textAlign: 'center' }}>
          <Chip label="Pricing" color="primary" />
          <Typography component="h1" variant="h1" sx={{ color: 'text.primary', fontSize: { xs: 38, md: 52 }, fontWeight: 800 }}>
            Simple pricing for your household
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: 18 }}>
            Start free, upgrade when you are ready. No hidden fees, cancel any time.
          </Typography>
        </Stack>

        <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' } }}>
          {PRICING_PLANS.map((plan) => (
            <Card
              key={plan.name}
              sx={{
                bgcolor: plan.highlighted ? 'primary.main' : 'background.paper',
                color: plan.highlighted ? 'primary.contrastText' : 'text.secondary',
                p: 3.5,
              }}
            >
              <Stack spacing={2.5} sx={{ height: '100%' }}>
                <Stack spacing={1}>
                  <Typography
                    component="h2"
                    sx={{
                      color: plan.highlighted ? 'rgba(255,255,255,0.76)' : 'primary.main',
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: 1.2,
                      textTransform: 'uppercase',
                    }}
                  >
                    {plan.name}
                  </Typography>
                  <Typography sx={{ color: plan.highlighted ? 'primary.contrastText' : 'text.primary', fontSize: 48, fontWeight: 800, lineHeight: 1 }}>
                    {plan.price}{' '}
                    <Box component="span" sx={{ color: plan.highlighted ? 'rgba(255,255,255,0.68)' : 'text.secondary', fontSize: 16, fontWeight: 500 }}>
                      {plan.cadence}
                    </Box>
                  </Typography>
                  <Typography sx={{ color: plan.highlighted ? 'rgba(255,255,255,0.76)' : 'text.secondary', fontSize: 14 }}>
                    {plan.summary}
                  </Typography>
                </Stack>
                <Stack component="ul" spacing={1.25} sx={{ flex: 1, listStyle: 'none', m: 0, p: 0 }}>
                  {plan.features.map((feature) => (
                    <Stack key={feature} component="li" direction="row" spacing={1} sx={{ alignItems: 'center', fontSize: 14 }}>
                      <CheckCircleIcon fontSize="small" sx={{ color: plan.highlighted ? 'rgba(255,255,255,0.76)' : 'primary.main' }} />
                      <span>{feature}</span>
                    </Stack>
                  ))}
                </Stack>
                <Button component="a" href={APP_URL} variant={plan.highlighted ? 'contained' : 'outlined'} color={plan.highlighted ? 'secondary' : 'primary'} size="large">
                  {plan.cta}
                </Button>
              </Stack>
            </Card>
          ))}
        </Box>
        <Typography sx={{ color: 'text.secondary', fontSize: 14, mt: 3, textAlign: 'center' }}>
          All prices in USD. Plus plan billed monthly. Cancel any time from your account settings.
        </Typography>
      </Container>
    </SiteShell>
  )
}
