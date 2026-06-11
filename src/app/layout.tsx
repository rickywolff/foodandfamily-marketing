import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter'
import { Plus_Jakarta_Sans } from 'next/font/google'
import MuiThemeProvider from '@/components/providers/MuiThemeProvider'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: {
    default: 'Food & Family',
    template: '%s | Food & Family',
  },
  description: 'A recipe, meal planning, and shopping app for families and households.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport = {
  themeColor: '#F8F6F3',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <MuiThemeProvider>
            {children}
            <Analytics />
            <SpeedInsights />
          </MuiThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  )
}
