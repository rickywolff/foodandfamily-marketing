import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import SiteShell from '@/components/SiteShell'
import { APP_URL, SAMPLE_RECIPES, SEO_INDEXES } from '@/lib/site'

export default function SeoIndexPage({ kind }: { kind: 'recipes' | 'mealPlans' }) {
  const content = SEO_INDEXES[kind]

  return (
    <SiteShell>
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Stack spacing={2} sx={{ maxWidth: 720 }}>
          <Typography sx={{ color: 'primary.main', fontSize: 12, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase' }}>
            {content.eyebrow}
          </Typography>
          <Typography component="h1" variant="h1" sx={{ color: 'text.primary', fontSize: { xs: 38, md: 56 }, fontWeight: 800, lineHeight: 1.08 }}>
            {content.title}
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: 18, lineHeight: 1.7 }}>
            {content.body}
          </Typography>
          <Box>
            <Button component="a" href={APP_URL} variant="contained" size="large">
              {content.cta}
            </Button>
          </Box>
        </Stack>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, mt: 6 }}>
          {SAMPLE_RECIPES.map((recipe) => (
            <Card key={recipe} sx={{ p: 3 }}>
              <Typography component="h2" sx={{ color: 'text.primary', fontSize: 18, fontWeight: 800 }}>
                {recipe}
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.7, mt: 1 }}>
                Public SEO pages will attach real sanitized recipe and meal-plan data in the next data project.
              </Typography>
            </Card>
          ))}
        </Box>
      </Container>
    </SiteShell>
  )
}
