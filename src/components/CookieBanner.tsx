'use client'

import { useSyncExternalStore } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import NextLink from 'next/link'
import { ROUTES } from '@/lib/site'

const COOKIE_KEY = 'ff_cookie_consent'
const COOKIE_CHANGE_EVENT = 'ff_cookie_consent_change'

function getConsentCookie() {
  if (typeof document === 'undefined') return null
  return document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${COOKIE_KEY}=`))
    ?.split('=')[1] ?? null
}

function setConsentCookie(value: 'accepted' | 'declined') {
  const expires = new Date()
  expires.setFullYear(expires.getFullYear() + 1)
  document.cookie = `${COOKIE_KEY}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`
}

function subscribeToConsentCookie(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(COOKIE_CHANGE_EVENT, onStoreChange)
  return () => window.removeEventListener(COOKIE_CHANGE_EVENT, onStoreChange)
}

function getCookieBannerSnapshot() {
  return !getConsentCookie()
}

function getCookieBannerServerSnapshot() {
  return false
}

export default function CookieBanner() {
  const visible = useSyncExternalStore(subscribeToConsentCookie, getCookieBannerSnapshot, getCookieBannerServerSnapshot)

  function choose(value: 'accepted' | 'declined') {
    setConsentCookie(value)
    window.dispatchEvent(new Event(COOKIE_CHANGE_EVENT))
  }

  if (!visible) return null

  return (
    <Box
      role="region"
      aria-label="Cookie consent"
      sx={{
        position: 'fixed',
        left: '50%',
        bottom: 24,
        transform: 'translateX(-50%)',
        width: 'min(560px, calc(100% - 32px))',
        bgcolor: 'text.primary',
        color: '#F5F0EB',
        borderRadius: 3,
        boxShadow: '0 12px 40px rgba(28, 25, 23, 0.18)',
        p: 2,
        zIndex: 20,
      }}
    >
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' } }}>
        <Typography sx={{ flex: 1, fontSize: 14, lineHeight: 1.6 }}>
          We use cookies to improve your experience.{' '}
          <Link component={NextLink} href={ROUTES.privacy} sx={{ color: '#A8D5CB', textDecoration: 'underline' }}>
            Learn more
          </Link>
          .
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button size="small" variant="contained" onClick={() => choose('accepted')} aria-label="Accept cookies">
            Accept
          </Button>
          <Button
            size="small"
            variant="outlined"
            onClick={() => choose('declined')}
            aria-label="Decline cookies"
            sx={{ color: '#F5F0EB', borderColor: '#8A837C' }}
          >
            Decline
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
