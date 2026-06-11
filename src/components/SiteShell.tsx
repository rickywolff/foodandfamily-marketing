import Box from '@mui/material/Box'
import CookieBanner from './CookieBanner'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ bgcolor: 'background.default', color: 'text.secondary', minHeight: '100dvh' }}>
      <SiteHeader />
      <Box component="main">{children}</Box>
      <SiteFooter />
      <CookieBanner />
    </Box>
  )
}
