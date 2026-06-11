'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import SiteShell from '@/components/SiteShell'
import { APP_URL } from '@/lib/site'
import { buildMealPlan, type MealPreference, type PlannedMeal } from '@/lib/meal-planner'

export default function MealPlannerTool() {
  const [householdSize, setHouseholdSize] = useState(4)
  const [preference, setPreference] = useState<MealPreference>('balanced')
  const [maxMinutes, setMaxMinutes] = useState(30)
  const [plan, setPlan] = useState<PlannedMeal[]>(() => buildMealPlan({ householdSize: 4, preference: 'balanced', maxMinutes: 30 }))

  function submit() {
    setPlan(buildMealPlan({ householdSize, preference, maxMinutes }))
  }

  return (
    <SiteShell>
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Stack spacing={2} sx={{ maxWidth: 760, mb: 5 }}>
          <Typography sx={{ color: 'primary.main', fontSize: 12, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase' }}>
            Free tool
          </Typography>
          <Typography component="h1" variant="h1" sx={{ color: 'text.primary', fontSize: { xs: 38, md: 56 }, fontWeight: 800, lineHeight: 1.08 }}>
            Build a simple weekly meal plan
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: 18, lineHeight: 1.7 }}>
            Get a quick seven-day dinner plan, then save the real thing in Food & Family when you are ready for recipes, shopping lists, and household collaboration.
          </Typography>
        </Stack>

        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '360px 1fr' } }}>
          <Card sx={{ p: 3 }}>
            <Stack spacing={3}>
              <TextField
                label="Household size"
                type="number"
                value={householdSize}
                slotProps={{ htmlInput: { min: 1, max: 10 } }}
                onChange={(event) => setHouseholdSize(Number(event.target.value))}
              />
              <FormControl fullWidth>
                <InputLabel htmlFor="meal-style" shrink>
                  Meal style
                </InputLabel>
                <Box
                  component="select"
                  id="meal-style"
                  aria-label="Meal style"
                  value={preference}
                  onChange={(event) => setPreference(event.target.value as MealPreference)}
                  sx={{
                    appearance: 'auto',
                    bgcolor: 'background.paper',
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 1,
                    color: 'text.primary',
                    font: 'inherit',
                    minHeight: 56,
                    mt: 2,
                    px: 1.75,
                  }}
                >
                  <option value="balanced">Balanced</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="kid-friendly">Kid-friendly</option>
                </Box>
              </FormControl>
              <Stack spacing={1}>
                <Typography sx={{ color: 'text.primary', fontWeight: 700 }}>Max weeknight time: {maxMinutes} min</Typography>
                <Box
                  component="input"
                  type="range"
                  aria-label="Max weeknight time"
                  min={20}
                  max={60}
                  step={5}
                  value={maxMinutes}
                  onChange={(event) => setMaxMinutes(Number(event.target.value))}
                  sx={{
                    accentColor: 'primary.main',
                    height: 32,
                    width: '100%',
                  }}
                />
              </Stack>
              <Button variant="contained" size="large" onClick={submit}>
                Build plan
              </Button>
            </Stack>
          </Card>

          <Stack spacing={2}>
            {plan.map((meal) => (
              <Card key={meal.day} sx={{ p: 2.5 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'space-between' }}>
                  <Stack spacing={0.5}>
                    <Typography sx={{ color: 'primary.main', fontSize: 12, fontWeight: 800, textTransform: 'uppercase' }}>
                      {meal.day}
                    </Typography>
                    <Typography component="h2" sx={{ color: 'text.primary', fontSize: 20, fontWeight: 800 }}>
                      {meal.title}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
                      {meal.minutes} min - {meal.servings} servings
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: 'text.secondary', fontSize: 14, maxWidth: 280 }}>
                    {meal.shoppingHint}
                  </Typography>
                </Stack>
              </Card>
            ))}
            <Card sx={{ bgcolor: (theme) => theme.app.primaryContainer, p: 3 }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between' }}>
                <Typography sx={{ color: (theme) => theme.app.onPrimaryContainer, fontWeight: 800 }}>
                  Want recipes, servings, and a shopping list connected?
                </Typography>
                <Button component="a" href={APP_URL} variant="contained">
                  Save this in Food & Family
                </Button>
              </Stack>
            </Card>
          </Stack>
        </Box>
      </Container>
    </SiteShell>
  )
}
