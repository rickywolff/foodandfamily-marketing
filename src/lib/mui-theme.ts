import { createTheme } from '@mui/material/styles'
import type { Components, Theme } from '@mui/material/styles'

const app = {
  primary: '#2F5F54',
  onPrimary: '#FFFFFF',
  primaryContainer: '#EAF2F0',
  onPrimaryContainer: '#0D221D',
  secondary: '#C4856A',
  onSecondary: '#1C1917',
  secondaryContainer: '#FAF0EB',
  onSecondaryContainer: '#35170C',
  surface: '#F8F6F3',
  onSurface: '#1C1917',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#FDFCFB',
  surfaceContainer: '#FAF9F7',
  surfaceContainerHigh: '#F2EFE9',
  surfaceVariant: '#F2EFE9',
  onSurfaceVariant: '#655D57',
  outline: '#C8C1B8',
  outlineVariant: '#E2DDD6',
  error: '#A83A25',
  onError: '#FFFFFF',
  shadowSoft: '0 1px 2px rgba(28, 25, 23, 0.08), 0 2px 8px rgba(28, 25, 23, 0.05)',
  shadowRaised: '0 2px 6px rgba(28, 25, 23, 0.10), 0 8px 24px rgba(28, 25, 23, 0.07)',
}

type AppThemeTokens = typeof app

declare module '@mui/material/styles' {
  interface Theme {
    app: AppThemeTokens
  }

  interface ThemeOptions {
    app?: AppThemeTokens
  }
}

const components: Components<Theme> = {
  MuiCssBaseline: {
    styleOverrides: {
      html: {
        minHeight: '100%',
        scrollBehavior: 'smooth',
        backgroundColor: app.surface,
      },
      body: {
        minHeight: '100%',
        margin: 0,
        backgroundColor: app.surface,
        color: app.onSurfaceVariant,
      },
      '*': {
        boxSizing: 'border-box',
      },
    },
  },
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        borderRadius: 999,
        letterSpacing: 0,
        minHeight: 46,
        paddingInline: 22,
        textTransform: 'none',
        fontWeight: 700,
      },
    },
  },
  MuiCard: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        backgroundColor: app.surfaceContainerLowest,
        backgroundImage: 'none',
        border: `1px solid ${app.outlineVariant}`,
        borderRadius: 8,
        boxShadow: 'none',
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 999,
        fontWeight: 700,
      },
    },
  },
}

const muiTheme = createTheme({
  app,
  palette: {
    mode: 'light',
    primary: { main: app.primary, contrastText: app.onPrimary },
    secondary: { main: app.secondary, contrastText: app.onSecondary },
    error: { main: app.error, contrastText: app.onError },
    background: { default: app.surface, paper: app.surfaceContainerLowest },
    text: { primary: app.onSurface, secondary: app.onSurfaceVariant },
    divider: app.outlineVariant,
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: 'var(--font-sans), sans-serif',
    h1: { fontFamily: 'var(--font-sans), sans-serif', letterSpacing: 0 },
    h2: { fontFamily: 'var(--font-sans), sans-serif', letterSpacing: 0 },
    h3: { fontFamily: 'var(--font-sans), sans-serif', letterSpacing: 0 },
    button: { letterSpacing: 0, textTransform: 'none' },
  },
  components,
})

export default muiTheme
