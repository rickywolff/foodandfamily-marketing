# Next MUI Marketing Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the marketing website as a standalone Next.js App Router and Material UI site with clean URLs, no Tailwind, preserved marketing content, SEO route foundations, and a first deterministic meal-planner tool.

**Architecture:** Keep this repository as the separate public marketing site deployed on Vercel. Use Next server pages for public content, narrow client components for cookie consent and the free tool, and shared constants for routes and marketing copy. Public app CTAs continue to point to `https://app.foodandfamily.app`.

**Tech Stack:** Next.js 16, React 19, TypeScript, Material UI 9, Emotion, Vitest, Testing Library, Vercel.

---

## File Structure

- Modify: `package.json` - replace Tailwind scripts/dependencies with Next, MUI, TypeScript, Vitest, lint, and verification scripts.
- Modify: `package-lock.json` - regenerate through `npm install`.
- Create: `tsconfig.json` - TypeScript configuration for Next App Router.
- Create: `next-env.d.ts` - Next type declarations.
- Create: `next.config.ts` - Next configuration.
- Create: `eslint.config.mjs` - flat ESLint config for Next and TypeScript.
- Create: `vitest.config.ts` - Vitest configuration with jsdom and the `@/*` path alias.
- Create: `src/test/setup.ts` - Testing Library DOM matchers.
- Create: `src/lib/site.ts` - canonical routes, app URL, feature cards, pricing plans, privacy policy content, SEO stub content, and recipe sample content.
- Create: `src/lib/site.test.ts` - route and content contract tests.
- Create: `src/lib/mui-theme.ts` - Material UI theme matching the main app's MD3-inspired colors and shape.
- Create: `src/lib/mui-theme.test.ts` - theme contract tests.
- Create: `src/components/providers/MuiThemeProvider.tsx` - client theme provider.
- Create: `src/components/providers/MuiThemeProvider.test.tsx` - provider smoke test.
- Create: `src/app/globals.css` - tiny global CSS, no Tailwind imports.
- Create: `src/app/layout.tsx` - root metadata, font, MUI cache provider, analytics, speed insights, and theme provider.
- Create: `src/components/BrandMark.tsx` - inline Food & Family logo mark.
- Create: `src/components/SiteHeader.tsx` - MUI site header with clean links.
- Create: `src/components/SiteFooter.tsx` - MUI footer with clean links.
- Create: `src/components/CookieBanner.tsx` - client cookie consent banner replacing `cookie.js`.
- Create: `src/components/SiteShell.tsx` - shared shell wrapping header, main content, footer, and cookie banner.
- Create: `src/components/SiteShell.test.tsx` - shell, header, footer, and cookie behavior tests.
- Move: `icon.svg` to `public/icon.svg`.
- Move: `assets/screenshots/Screenshot 2026-04-17 205421.png` to `public/assets/screenshots/Screenshot 2026-04-17 205421.png`.
- Create: `src/components/home/HomePageContent.tsx` - migrated landing page content in MUI.
- Create: `src/components/home/HomePageContent.test.tsx` - landing content tests.
- Create: `src/app/page.tsx` - home route.
- Create: `src/components/pricing/PricingPageContent.tsx` - migrated pricing content in MUI.
- Create: `src/components/pricing/PricingPageContent.test.tsx` - pricing content tests.
- Create: `src/app/pricing/page.tsx` - pricing route.
- Create: `src/components/privacy/PrivacyPageContent.tsx` - migrated privacy policy content in MUI.
- Create: `src/components/privacy/PrivacyPageContent.test.tsx` - privacy content tests.
- Create: `src/app/privacy/page.tsx` - privacy route.
- Create: `src/components/seo/SeoIndexPage.tsx` - reusable simple SEO index surface for recipes and meal plans.
- Create: `src/components/seo/SeoIndexPage.test.tsx` - SEO index tests.
- Create: `src/app/recipes/page.tsx` - recipe SEO index route.
- Create: `src/app/meal-plans/page.tsx` - meal-plan SEO index route.
- Create: `src/lib/meal-planner.ts` - deterministic free tool plan generator.
- Create: `src/lib/meal-planner.test.ts` - meal planner logic tests.
- Create: `src/components/tools/MealPlannerTool.tsx` - public client-side meal planner UI.
- Create: `src/components/tools/MealPlannerTool.test.tsx` - tool interaction tests.
- Create: `src/app/tools/meal-planner/page.tsx` - tool route.
- Create: `src/lib/no-tailwind.test.ts` - static guard that Tailwind and legacy HTML files are removed.
- Delete: `index.html`, `pricing.html`, `privacy.html`, `input.css`, `output.css`, `tailwind.config.js`, `cookie.js`.

---

### Task 1: Bootstrap Next, MUI, TypeScript, and Test Tooling

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Create: `next.config.ts`
- Create: `eslint.config.mjs`
- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`

- [ ] **Step 1: Replace `package.json` scripts and dependencies**

Replace `package.json` with:

```json
{
  "name": "foodandfamily-marketing",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "verify": "npm run lint && npm run typecheck && npm run test && npm run build"
  },
  "dependencies": {
    "@emotion/cache": "^11.14.0",
    "@emotion/react": "^11.14.0",
    "@emotion/styled": "^11.14.1",
    "@mui/icons-material": "^9.0.0",
    "@mui/material": "^9.0.0",
    "@mui/material-nextjs": "^9.0.0",
    "@vercel/analytics": "^2.0.1",
    "@vercel/speed-insights": "^2.0.0",
    "next": "16.2.1",
    "react": "19.2.4",
    "react-dom": "19.2.4"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.2",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.1",
    "jsdom": "^29.0.2",
    "typescript": "^5",
    "vitest": "^4.1.2"
  }
}
```

- [ ] **Step 2: Install dependencies and regenerate the lockfile**

Run:

```bash
npm install
```

Expected: install completes, `package-lock.json` is updated, and `tailwindcss` is no longer present as a direct dependency.

- [ ] **Step 3: Add TypeScript and Next config**

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "baseUrl": ".",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `next-env.d.ts`:

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// This file is generated by Next.js in many projects. It is checked in here so
// typecheck works before the first `next dev` or `next build` run.
```

Create `next.config.ts`:

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  devIndicators: false,
}

export default nextConfig
```

- [ ] **Step 4: Add ESLint config**

Create `eslint.config.mjs`:

```js
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    '.vercel/**',
  ]),
])

export default eslintConfig
```

- [ ] **Step 5: Add Vitest config and setup**

Create `vitest.config.ts`:

```ts
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
```

Create `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest'
```

- [ ] **Step 6: Run the empty test suite**

Run:

```bash
npm test -- --passWithNoTests
```

Expected: Vitest exits successfully with no test files. Continue only after the test command itself is callable.

- [ ] **Step 7: Commit tooling scaffold**

Run:

```bash
git add package.json package-lock.json tsconfig.json next-env.d.ts next.config.ts eslint.config.mjs vitest.config.ts src/test/setup.ts
git commit -m "chore: scaffold next mui marketing app"
```

---

### Task 2: Add Route and Marketing Content Contracts

**Files:**
- Create: `src/lib/site.test.ts`
- Create: `src/lib/site.ts`

- [ ] **Step 1: Write the failing route/content contract test**

Create `src/lib/site.test.ts`:

```ts
import { describe, expect, it } from 'vitest'
import {
  APP_URL,
  FEATURE_CARDS,
  FOOTER_LINKS,
  NAV_LINKS,
  PRICING_PLANS,
  PRIVACY_SECTIONS,
  ROUTES,
} from './site'

describe('site constants', () => {
  it('uses clean internal routes without .html suffixes', () => {
    const routeValues = Object.values(ROUTES)
    expect(routeValues).toContain('/pricing')
    expect(routeValues).toContain('/privacy')
    expect(routeValues).toContain('/tools/meal-planner')
    expect(routeValues.every((route) => !route.endsWith('.html'))).toBe(true)
    expect(NAV_LINKS.every((link) => !link.href.endsWith('.html'))).toBe(true)
    expect(FOOTER_LINKS.every((link) => !link.href.endsWith('.html'))).toBe(true)
  })

  it('keeps app CTAs on the product subdomain', () => {
    expect(APP_URL).toBe('https://app.foodandfamily.app')
  })

  it('preserves the core marketing content from the static site', () => {
    expect(FEATURE_CARDS.map((card) => card.title)).toEqual([
      'Weekly meal planning',
      'Smart shopping list',
      'AI recipe generation',
      'Shared household',
      'Recipe library',
      'Cooking mode',
    ])
    expect(PRICING_PLANS.map((plan) => plan.name)).toEqual(['Free', 'Plus'])
    expect(PRIVACY_SECTIONS).toHaveLength(9)
  })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
npm test -- src/lib/site.test.ts
```

Expected: FAIL because `src/lib/site.ts` does not exist.

- [ ] **Step 3: Add the site constants**

Create `src/lib/site.ts`:

```ts
export const APP_URL = 'https://app.foodandfamily.app'

export const ROUTES = {
  home: '/',
  pricing: '/pricing',
  privacy: '/privacy',
  recipes: '/recipes',
  mealPlans: '/meal-plans',
  mealPlannerTool: '/tools/meal-planner',
} as const

export const NAV_LINKS = [
  { label: 'Pricing', href: ROUTES.pricing },
  { label: 'Recipes', href: ROUTES.recipes },
  { label: 'Meal plans', href: ROUTES.mealPlans },
  { label: 'Free tools', href: ROUTES.mealPlannerTool },
] as const

export const FOOTER_LINKS = [
  { label: 'Pricing', href: ROUTES.pricing },
  { label: 'Privacy Policy', href: ROUTES.privacy },
  { label: 'Open App', href: APP_URL },
] as const

export const FEATURE_CARDS = [
  {
    title: 'Weekly meal planning',
    body: 'Drag recipes onto your weekly calendar, add custom meals like leftovers or takeout, and keep the whole family in sync.',
    icon: 'calendar',
  },
  {
    title: 'Smart shopping list',
    body: 'Ingredients from your meal plan flow straight into a shared shopping list, grouped by category and updated in real time.',
    icon: 'shopping',
  },
  {
    title: 'AI recipe generation',
    body: 'Describe what you are craving and let AI create a full family recipe with ingredients, steps, and serving sizes included.',
    icon: 'auto',
  },
  {
    title: 'Shared household',
    body: 'Invite your partner or family members. Everyone sees the same recipes, plan, and shopping list.',
    icon: 'group',
  },
  {
    title: 'Recipe library',
    body: 'Import recipes from any website, add your own, or browse a shared collection. Filter by meal type, time, and more.',
    icon: 'library',
  },
  {
    title: 'Cooking mode',
    body: 'Step-by-step guided cooking keeps your place in the recipe while your hands are busy.',
    icon: 'cooking',
  },
] as const

export const PRICING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    cadence: '/ month',
    summary: 'Everything you need to get started.',
    highlighted: false,
    cta: 'Get started',
    features: [
      '1 household',
      'Unlimited recipes',
      'Weekly meal planning',
      'Shared shopping list',
      'Recipe import from any website',
      'Cooking mode',
    ],
  },
  {
    name: 'Plus',
    price: '$4.99',
    cadence: '/ month',
    summary: 'For households that want more from AI.',
    highlighted: true,
    cta: 'Start free trial',
    features: [
      'Everything in Free',
      'Unlimited AI recipe generation',
      'AI suggestions from your fridge',
      'Priority support',
    ],
  },
] as const

export const PRIVACY_SECTIONS = [
  {
    title: '1. Information we collect',
    body: [
      'Account information: your email address and, if you sign in with Google or Apple, your name and profile picture.',
      'Content you create: recipes, meal plans, shopping list items, and household membership data.',
      'Usage data: pages visited, features used, and error logs, collected to improve the app.',
      'Device information: operating system, browser type, and app version.',
    ],
  },
  {
    title: '2. Cookies and tracking',
    body: [
      'We use cookies to keep you signed in and to understand how the app is used. When you visit this website, we display a cookie consent banner. You can accept or decline non-essential cookies at any time.',
      'Essential cookies are required for authentication and session management. Analytics cookies are only set if you accept.',
    ],
  },
  {
    title: '3. How we use your information',
    body: [
      'To provide and maintain the Food & Family service.',
      'To sync your data across devices and household members.',
      'To power AI features such as recipe generation and suggestions.',
      'To send transactional emails such as invites and password resets.',
    ],
  },
  {
    title: '4. Data sharing',
    body: [
      'We do not sell your personal data. We share data only with infrastructure, AI, and payment providers needed to run Food & Family.',
      'Current providers include Supabase, Vercel, Google Gemini, OpenRouter, Stripe, and Google Play.',
    ],
  },
  {
    title: '5. Data retention',
    body: ['We keep your data for as long as your account is active. If you delete your account, your personal data is deleted within 30 days.'],
  },
  {
    title: '6. Your rights',
    body: ['Depending on your location, you may have the right to access, correct, export, or delete your personal data. Contact hello@foodandfamily.app to exercise these rights.'],
  },
  {
    title: "7. Children's privacy",
    body: ['Food & Family is not directed at children under 13. We do not knowingly collect personal data from children under 13.'],
  },
  {
    title: '8. Changes to this policy',
    body: ['We may update this policy from time to time. The last updated date at the top of the privacy page reflects the most recent revision.'],
  },
  {
    title: '9. Contact',
    body: ['Questions or concerns? Email hello@foodandfamily.app.'],
  },
] as const

export const SEO_INDEXES = {
  recipes: {
    eyebrow: 'Recipe ideas',
    title: 'Family recipes built for real weeknights',
    body: 'Browse public Food & Family recipe ideas for dinners, meal planning, and household cooking.',
    cta: 'Open the recipe app',
  },
  mealPlans: {
    eyebrow: 'Meal plans',
    title: 'Weekly meal plans families can actually follow',
    body: 'Explore public meal-plan ideas and save your own weekly rhythm in Food & Family.',
    cta: 'Plan your week',
  },
} as const

export const SAMPLE_RECIPES = [
  'One-pan lemon chicken and rice',
  'Veggie pasta with hidden lentils',
  'Build-your-own taco bowls',
] as const
```

- [ ] **Step 4: Run the test to verify it passes**

Run:

```bash
npm test -- src/lib/site.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit content contracts**

Run:

```bash
git add src/lib/site.ts src/lib/site.test.ts
git commit -m "test: add marketing route content contracts"
```

---

### Task 3: Add the MUI Theme, Provider, Layout, and Globals

**Files:**
- Create: `src/lib/mui-theme.test.ts`
- Create: `src/lib/mui-theme.ts`
- Create: `src/components/providers/MuiThemeProvider.test.tsx`
- Create: `src/components/providers/MuiThemeProvider.tsx`
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`

- [ ] **Step 1: Write the failing theme test**

Create `src/lib/mui-theme.test.ts`:

```ts
import { describe, expect, it } from 'vitest'
import muiTheme from './mui-theme'

describe('muiTheme', () => {
  it('uses the Food & Family MD3-inspired core tokens', () => {
    expect(muiTheme.palette.primary.main).toBe('#2F5F54')
    expect(muiTheme.palette.secondary.main).toBe('#C4856A')
    expect(muiTheme.palette.background.default).toBe('#F8F6F3')
    expect(muiTheme.shape.borderRadius).toBe(8)
  })

  it('keeps marketing buttons rounded and non-uppercase', () => {
    const root = muiTheme.components?.MuiButton?.styleOverrides?.root
    expect(root).toBeDefined()
    expect(muiTheme.typography.button?.textTransform).toBe('none')
  })
})
```

- [ ] **Step 2: Run the theme test to verify it fails**

Run:

```bash
npm test -- src/lib/mui-theme.test.ts
```

Expected: FAIL because `src/lib/mui-theme.ts` does not exist.

- [ ] **Step 3: Add the theme**

Create `src/lib/mui-theme.ts`:

```ts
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
```

- [ ] **Step 4: Run the theme test to verify it passes**

Run:

```bash
npm test -- src/lib/mui-theme.test.ts
```

Expected: PASS.

- [ ] **Step 5: Write the failing provider test**

Create `src/components/providers/MuiThemeProvider.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MuiThemeProvider from './MuiThemeProvider'

describe('MuiThemeProvider', () => {
  it('renders children inside the MUI provider', () => {
    render(
      <MuiThemeProvider>
        <button type="button">Inside provider</button>
      </MuiThemeProvider>,
    )

    expect(screen.getByRole('button', { name: 'Inside provider' })).toBeInTheDocument()
  })
})
```

- [ ] **Step 6: Run the provider test to verify it fails**

Run:

```bash
npm test -- src/components/providers/MuiThemeProvider.test.tsx
```

Expected: FAIL because `MuiThemeProvider.tsx` does not exist.

- [ ] **Step 7: Add the provider, globals, and layout**

Create `src/components/providers/MuiThemeProvider.tsx`:

```tsx
'use client'

import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import muiTheme from '@/lib/mui-theme'

export default function MuiThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
```

Create `src/app/globals.css`:

```css
html {
  min-height: 100%;
}

body {
  min-height: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}
```

Create `src/app/layout.tsx`:

```tsx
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
```

- [ ] **Step 8: Run theme and provider tests**

Run:

```bash
npm test -- src/lib/mui-theme.test.ts src/components/providers/MuiThemeProvider.test.tsx
```

Expected: PASS.

- [ ] **Step 9: Commit theme foundation**

Run:

```bash
git add src/lib/mui-theme.ts src/lib/mui-theme.test.ts src/components/providers/MuiThemeProvider.tsx src/components/providers/MuiThemeProvider.test.tsx src/app/globals.css src/app/layout.tsx
git commit -m "feat: add mui marketing theme foundation"
```

---

### Task 4: Add Shared Site Shell and Cookie Banner

**Files:**
- Create: `src/components/SiteShell.test.tsx`
- Create: `src/components/BrandMark.tsx`
- Create: `src/components/SiteHeader.tsx`
- Create: `src/components/SiteFooter.tsx`
- Create: `src/components/CookieBanner.tsx`
- Create: `src/components/SiteShell.tsx`

- [ ] **Step 1: Write the failing shell and cookie tests**

Create `src/components/SiteShell.test.tsx`:

```tsx
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import SiteShell from './SiteShell'

describe('SiteShell', () => {
  beforeEach(() => {
    document.cookie = 'ff_cookie_consent=; Max-Age=0; path=/'
  })

  it('renders clean navigation links and app CTA', () => {
    render(
      <SiteShell>
        <h1>Page content</h1>
      </SiteShell>,
    )

    expect(screen.getByRole('link', { name: /Food & Family/i })).toHaveAttribute('href', '/')
    expect(screen.getAllByRole('link', { name: 'Pricing' })[0]).toHaveAttribute('href', '/pricing')
    expect(screen.getByRole('link', { name: 'Open App' })).toHaveAttribute('href', 'https://app.foodandfamily.app')
    expect(screen.queryByRole('link', { name: /pricing.html/i })).not.toBeInTheDocument()
  })

  it('stores cookie consent when accepted', () => {
    render(
      <SiteShell>
        <h1>Page content</h1>
      </SiteShell>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Accept cookies' }))

    expect(document.cookie).toContain('ff_cookie_consent=accepted')
    expect(screen.queryByText(/We use cookies/i)).not.toBeInTheDocument()
  })

  it('stores cookie consent when declined', () => {
    render(
      <SiteShell>
        <h1>Page content</h1>
      </SiteShell>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Decline cookies' }))

    expect(document.cookie).toContain('ff_cookie_consent=declined')
    expect(screen.queryByText(/We use cookies/i)).not.toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run the shell test to verify it fails**

Run:

```bash
npm test -- src/components/SiteShell.test.tsx
```

Expected: FAIL because `SiteShell.tsx` does not exist.

- [ ] **Step 3: Add the shared shell components**

Create `src/components/BrandMark.tsx`:

```tsx
import Box from '@mui/material/Box'

export default function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <Box
      component="svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 98 100"
      aria-hidden="true"
      sx={{ display: 'block', height: size, width: size }}
    >
      <path fill="#2F5F54" d="M 46 14 A 5 5 0 0 1 46 24 L 26 24 L 26 38 L 40 38 A 5 5 0 0 1 40 48 L 26 48 L 26 56 C 32 56, 38 60, 38 68 L 38 86 A 3 3 0 0 1 32 86 L 32 74 A 2 2 0 0 0 28 74 L 28 86 A 3 3 0 0 1 22 86 L 22 74 A 2 2 0 0 0 18 74 L 18 86 A 3 3 0 0 1 12 86 L 12 68 C 12 60, 14 56, 16 56 L 16 14 Z" />
      <path fill="#2F5F54" d="M 86 14 A 5 5 0 0 1 86 24 L 66 24 L 66 38 L 80 38 A 5 5 0 0 1 80 48 L 66 48 L 66 56 C 78 56, 80 76, 56 88 L 56 14 Z" />
    </Box>
  )
}
```

Create `src/components/SiteHeader.tsx`:

```tsx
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
        <Stack component={Link} href={ROUTES.home} direction="row" spacing={1.25} sx={{ alignItems: 'center', color: 'text.primary' }}>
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
```

Create `src/components/SiteFooter.tsx`:

```tsx
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import NextLink from 'next/link'
import { FOOTER_LINKS } from '@/lib/site'

export default function SiteFooter() {
  return (
    <Container component="footer" maxWidth="lg" sx={{ borderTop: 1, borderColor: 'divider', mt: 8, py: 4 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between' }}>
        <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
          &copy; 2026 Food &amp; Family. All rights reserved.
        </Typography>
        <Stack direction="row" spacing={3}>
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              component={link.href.startsWith('/') ? NextLink : 'a'}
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
```

Create `src/components/CookieBanner.tsx`:

```tsx
'use client'

import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import NextLink from 'next/link'
import { ROUTES } from '@/lib/site'

const COOKIE_KEY = 'ff_cookie_consent'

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

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(!getConsentCookie())
  }, [])

  function choose(value: 'accepted' | 'declined') {
    setConsentCookie(value)
    setVisible(false)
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
          <Button size="small" variant="outlined" onClick={() => choose('declined')} aria-label="Decline cookies" sx={{ color: '#F5F0EB', borderColor: '#8A837C' }}>
            Decline
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
```

Create `src/components/SiteShell.tsx`:

```tsx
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
```

- [ ] **Step 4: Run the shell test to verify it passes**

Run:

```bash
npm test -- src/components/SiteShell.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit shared shell**

Run:

```bash
git add src/components/BrandMark.tsx src/components/SiteHeader.tsx src/components/SiteFooter.tsx src/components/CookieBanner.tsx src/components/SiteShell.tsx src/components/SiteShell.test.tsx
git commit -m "feat: add shared marketing shell"
```

---

### Task 5: Port the Home Page to MUI

**Files:**
- Move: `icon.svg` to `public/icon.svg`
- Move: `assets/screenshots/Screenshot 2026-04-17 205421.png` to `public/assets/screenshots/Screenshot 2026-04-17 205421.png`
- Create: `src/components/home/HomePageContent.test.tsx`
- Create: `src/components/home/HomePageContent.tsx`
- Create: `src/app/page.tsx`

- [ ] **Step 1: Move public assets**

Use PowerShell native moves:

```powershell
New-Item -ItemType Directory -Force -Path public\assets\screenshots | Out-Null
Move-Item -LiteralPath icon.svg -Destination public\icon.svg
Move-Item -LiteralPath 'assets\screenshots\Screenshot 2026-04-17 205421.png' -Destination 'public\assets\screenshots\Screenshot 2026-04-17 205421.png'
```

Expected: `public/icon.svg` and the screenshot exist. The old empty `assets/screenshots` directory can remain until the final cleanup task.

- [ ] **Step 2: Write the failing home page test**

Create `src/components/home/HomePageContent.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import HomePageContent from './HomePageContent'

describe('HomePageContent', () => {
  it('renders the migrated hero, features, screenshot, and clean pricing CTA', () => {
    render(<HomePageContent />)

    expect(screen.getByRole('heading', { name: /The kitchen app your whole family will actually use/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See pricing' })).toHaveAttribute('href', '/pricing')
    expect(screen.getByAltText(/Home screen showing today's meals/i)).toHaveAttribute('src', expect.stringContaining('/assets/screenshots/'))
    expect(screen.getByRole('heading', { name: 'Weekly meal planning' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cooking mode' })).toBeInTheDocument()
  })
})
```

- [ ] **Step 3: Run the home test to verify it fails**

Run:

```bash
npm test -- src/components/home/HomePageContent.test.tsx
```

Expected: FAIL because `HomePageContent.tsx` does not exist.

- [ ] **Step 4: Add the home content and route**

Create `src/components/home/HomePageContent.tsx`:

```tsx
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
}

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
```

Create `src/app/page.tsx`:

```tsx
import type { Metadata } from 'next'
import HomePageContent from '@/components/home/HomePageContent'

export const metadata: Metadata = {
  title: 'Food & Family - Cook together, eat better',
  description: 'Food & Family helps families plan meals, discover recipes, and build a shared kitchen together.',
}

export default function Page() {
  return <HomePageContent />
}
```

- [ ] **Step 5: Run the home test to verify it passes**

Run:

```bash
npm test -- src/components/home/HomePageContent.test.tsx
```

Expected: PASS.

- [ ] **Step 6: Commit home page port**

Run:

```bash
git add public/icon.svg public/assets/screenshots src/components/home/HomePageContent.tsx src/components/home/HomePageContent.test.tsx src/app/page.tsx
git commit -m "feat: port landing page to mui"
```

---

### Task 6: Port Pricing and Privacy Routes to MUI

**Files:**
- Create: `src/components/pricing/PricingPageContent.test.tsx`
- Create: `src/components/pricing/PricingPageContent.tsx`
- Create: `src/app/pricing/page.tsx`
- Create: `src/components/privacy/PrivacyPageContent.test.tsx`
- Create: `src/components/privacy/PrivacyPageContent.tsx`
- Create: `src/app/privacy/page.tsx`

- [ ] **Step 1: Write the failing pricing test**

Create `src/components/pricing/PricingPageContent.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PricingPageContent from './PricingPageContent'

describe('PricingPageContent', () => {
  it('renders both pricing plans and app CTAs', () => {
    render(<PricingPageContent />)

    expect(screen.getByRole('heading', { name: 'Simple pricing for your household' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Free' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Plus' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Get started|Start free trial/ }).every((link) => link.getAttribute('href') === 'https://app.foodandfamily.app')).toBe(true)
  })
})
```

- [ ] **Step 2: Run the pricing test to verify it fails**

Run:

```bash
npm test -- src/components/pricing/PricingPageContent.test.tsx
```

Expected: FAIL because `PricingPageContent.tsx` does not exist.

- [ ] **Step 3: Add pricing content and route**

Create `src/components/pricing/PricingPageContent.tsx`:

```tsx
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
                  <Typography component="h2" sx={{ color: plan.highlighted ? 'rgba(255,255,255,0.76)' : 'primary.main', fontSize: 12, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase' }}>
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
```

Create `src/app/pricing/page.tsx`:

```tsx
import type { Metadata } from 'next'
import PricingPageContent from '@/components/pricing/PricingPageContent'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, transparent pricing for Food & Family. Free to start, upgrade when your household is ready.',
}

export default function Page() {
  return <PricingPageContent />
}
```

- [ ] **Step 4: Run the pricing test to verify it passes**

Run:

```bash
npm test -- src/components/pricing/PricingPageContent.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Write the failing privacy test**

Create `src/components/privacy/PrivacyPageContent.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PrivacyPageContent from './PrivacyPageContent'

describe('PrivacyPageContent', () => {
  it('renders the policy sections and contact email', () => {
    render(<PrivacyPageContent />)

    expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeInTheDocument()
    expect(screen.getByText('Last updated: April 17, 2026')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '1. Information we collect' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '9. Contact' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'hello@foodandfamily.app' })).toHaveAttribute('href', 'mailto:hello@foodandfamily.app')
  })
})
```

- [ ] **Step 6: Run the privacy test to verify it fails**

Run:

```bash
npm test -- src/components/privacy/PrivacyPageContent.test.tsx
```

Expected: FAIL because `PrivacyPageContent.tsx` does not exist.

- [ ] **Step 7: Add privacy content and route**

Create `src/components/privacy/PrivacyPageContent.tsx`:

```tsx
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import SiteShell from '@/components/SiteShell'
import { PRIVACY_SECTIONS } from '@/lib/site'

export default function PrivacyPageContent() {
  return (
    <SiteShell>
      <Container component="article" maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography component="h1" variant="h1" sx={{ color: 'text.primary', fontSize: { xs: 36, md: 46 }, fontWeight: 800, mb: 1 }}>
          Privacy Policy
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 14, mb: 6 }}>
          Last updated: April 17, 2026
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.8, mb: 4 }}>
          Food &amp; Family (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This policy explains what data we collect, how we use it, and your rights.
        </Typography>

        <Stack spacing={4}>
          {PRIVACY_SECTIONS.map((section) => (
            <Stack key={section.title} spacing={1.25}>
              <Typography component="h2" sx={{ color: 'text.primary', fontSize: 18, fontWeight: 800 }}>
                {section.title}
              </Typography>
              {section.body.map((paragraph) => (
                <Typography key={paragraph} sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.8 }}>
                  {paragraph.includes('hello@foodandfamily.app') ? (
                    <>
                      Questions or concerns? Email{' '}
                      <Link href="mailto:hello@foodandfamily.app">hello@foodandfamily.app</Link>.
                    </>
                  ) : (
                    paragraph
                  )}
                </Typography>
              ))}
            </Stack>
          ))}
        </Stack>
      </Container>
    </SiteShell>
  )
}
```

Create `src/app/privacy/page.tsx`:

```tsx
import type { Metadata } from 'next'
import PrivacyPageContent from '@/components/privacy/PrivacyPageContent'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Food & Family.',
}

export default function Page() {
  return <PrivacyPageContent />
}
```

- [ ] **Step 8: Run pricing and privacy tests**

Run:

```bash
npm test -- src/components/pricing/PricingPageContent.test.tsx src/components/privacy/PrivacyPageContent.test.tsx
```

Expected: PASS.

- [ ] **Step 9: Commit pricing and privacy routes**

Run:

```bash
git add src/components/pricing src/app/pricing src/components/privacy src/app/privacy
git commit -m "feat: port pricing and privacy pages to mui"
```

---

### Task 7: Add SEO Index Route Foundations

**Files:**
- Create: `src/components/seo/SeoIndexPage.test.tsx`
- Create: `src/components/seo/SeoIndexPage.tsx`
- Create: `src/app/recipes/page.tsx`
- Create: `src/app/meal-plans/page.tsx`

- [ ] **Step 1: Write the failing SEO index test**

Create `src/components/seo/SeoIndexPage.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SeoIndexPage from './SeoIndexPage'

describe('SeoIndexPage', () => {
  it('renders recipe SEO index content', () => {
    render(<SeoIndexPage kind="recipes" />)

    expect(screen.getByRole('heading', { name: /Family recipes built for real weeknights/i })).toBeInTheDocument()
    expect(screen.getByText('One-pan lemon chicken and rice')).toBeInTheDocument()
  })

  it('renders meal-plan SEO index content', () => {
    render(<SeoIndexPage kind="mealPlans" />)

    expect(screen.getByRole('heading', { name: /Weekly meal plans families can actually follow/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Plan your week' })).toHaveAttribute('href', 'https://app.foodandfamily.app')
  })
})
```

- [ ] **Step 2: Run the SEO index test to verify it fails**

Run:

```bash
npm test -- src/components/seo/SeoIndexPage.test.tsx
```

Expected: FAIL because `SeoIndexPage.tsx` does not exist.

- [ ] **Step 3: Add SEO index component and routes**

Create `src/components/seo/SeoIndexPage.tsx`:

```tsx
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
```

Create `src/app/recipes/page.tsx`:

```tsx
import type { Metadata } from 'next'
import SeoIndexPage from '@/components/seo/SeoIndexPage'

export const metadata: Metadata = {
  title: 'Family Recipes',
  description: 'Family recipe ideas from Food & Family for real weeknight cooking.',
}

export default function Page() {
  return <SeoIndexPage kind="recipes" />
}
```

Create `src/app/meal-plans/page.tsx`:

```tsx
import type { Metadata } from 'next'
import SeoIndexPage from '@/components/seo/SeoIndexPage'

export const metadata: Metadata = {
  title: 'Meal Plans',
  description: 'Weekly meal plan ideas for families and households.',
}

export default function Page() {
  return <SeoIndexPage kind="mealPlans" />
}
```

- [ ] **Step 4: Run the SEO index test**

Run:

```bash
npm test -- src/components/seo/SeoIndexPage.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit SEO route foundations**

Run:

```bash
git add src/components/seo src/app/recipes src/app/meal-plans
git commit -m "feat: add public seo route foundations"
```

---

### Task 8: Add the Deterministic Free Meal Planner Tool

**Files:**
- Create: `src/lib/meal-planner.test.ts`
- Create: `src/lib/meal-planner.ts`
- Create: `src/components/tools/MealPlannerTool.test.tsx`
- Create: `src/components/tools/MealPlannerTool.tsx`
- Create: `src/app/tools/meal-planner/page.tsx`

- [ ] **Step 1: Write the failing meal planner logic test**

Create `src/lib/meal-planner.test.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { buildMealPlan, type MealPlannerInput } from './meal-planner'

describe('buildMealPlan', () => {
  it('returns seven meals tailored to household size and preference', () => {
    const input: MealPlannerInput = {
      householdSize: 4,
      preference: 'balanced',
      maxMinutes: 30,
    }

    const plan = buildMealPlan(input)

    expect(plan).toHaveLength(7)
    expect(plan[0]).toMatchObject({
      day: 'Monday',
      servings: 4,
    })
    expect(plan.every((meal) => meal.minutes <= 30)).toBe(true)
  })

  it('uses vegetarian meals when requested', () => {
    const plan = buildMealPlan({ householdSize: 2, preference: 'vegetarian', maxMinutes: 45 })

    expect(plan.every((meal) => meal.tags.includes('vegetarian'))).toBe(true)
  })
})
```

- [ ] **Step 2: Run the meal planner logic test to verify it fails**

Run:

```bash
npm test -- src/lib/meal-planner.test.ts
```

Expected: FAIL because `meal-planner.ts` does not exist.

- [ ] **Step 3: Add deterministic meal planner logic**

Create `src/lib/meal-planner.ts`:

```ts
export type MealPreference = 'balanced' | 'vegetarian' | 'kid-friendly'

export type MealPlannerInput = {
  householdSize: number
  preference: MealPreference
  maxMinutes: number
}

export type PlannedMeal = {
  day: string
  title: string
  minutes: number
  servings: number
  tags: string[]
  shoppingHint: string
}

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const

const meals: Array<Omit<PlannedMeal, 'day' | 'servings'>> = [
  { title: 'One-pan lemon chicken and rice', minutes: 30, tags: ['balanced', 'kid-friendly'], shoppingHint: 'Chicken thighs, rice, lemon, peas' },
  { title: 'Veggie pasta with hidden lentils', minutes: 25, tags: ['vegetarian', 'kid-friendly'], shoppingHint: 'Pasta, red lentils, tomato sauce, carrots' },
  { title: 'Build-your-own taco bowls', minutes: 30, tags: ['balanced', 'kid-friendly'], shoppingHint: 'Beans, rice, peppers, corn, avocado' },
  { title: 'Sheet-pan gnocchi and vegetables', minutes: 25, tags: ['vegetarian'], shoppingHint: 'Gnocchi, zucchini, tomatoes, mozzarella' },
  { title: 'Salmon tray bake with potatoes', minutes: 35, tags: ['balanced'], shoppingHint: 'Salmon, potatoes, green beans, yogurt' },
  { title: 'Breakfast-for-dinner egg muffins', minutes: 30, tags: ['vegetarian', 'kid-friendly'], shoppingHint: 'Eggs, spinach, cheese, toast' },
  { title: 'Turkey meatball pita pockets', minutes: 30, tags: ['balanced', 'kid-friendly'], shoppingHint: 'Turkey mince, pita, cucumber, yogurt' },
  { title: 'Chickpea curry with naan', minutes: 35, tags: ['vegetarian'], shoppingHint: 'Chickpeas, coconut milk, curry paste, naan' },
]

function clampHouseholdSize(size: number) {
  if (!Number.isFinite(size)) return 4
  return Math.min(10, Math.max(1, Math.round(size)))
}

function clampMinutes(minutes: number) {
  if (!Number.isFinite(minutes)) return 30
  return Math.min(60, Math.max(20, Math.round(minutes)))
}

export function buildMealPlan(input: MealPlannerInput): PlannedMeal[] {
  const householdSize = clampHouseholdSize(input.householdSize)
  const maxMinutes = clampMinutes(input.maxMinutes)
  const preferred = meals.filter((meal) => meal.tags.includes(input.preference) && meal.minutes <= maxMinutes)
  const fallback = meals.filter((meal) => meal.minutes <= maxMinutes)
  const pool = preferred.length >= 3 ? preferred : fallback

  return days.map((day, index) => {
    const meal = pool[index % pool.length]
    return {
      ...meal,
      day,
      servings: householdSize,
    }
  })
}
```

- [ ] **Step 4: Run the meal planner logic test**

Run:

```bash
npm test -- src/lib/meal-planner.test.ts
```

Expected: PASS.

- [ ] **Step 5: Write the failing tool UI test**

Create `src/components/tools/MealPlannerTool.test.tsx`:

```tsx
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MealPlannerTool from './MealPlannerTool'

describe('MealPlannerTool', () => {
  it('generates a seven day plan and links to the app', () => {
    render(<MealPlannerTool />)

    fireEvent.change(screen.getByLabelText('Household size'), { target: { value: '3' } })
    fireEvent.mouseDown(screen.getByLabelText('Meal style'))
    fireEvent.click(screen.getByRole('option', { name: 'Kid-friendly' }))
    fireEvent.click(screen.getByRole('button', { name: 'Build plan' }))

    expect(screen.getByText('Monday')).toBeInTheDocument()
    expect(screen.getAllByText(/3 servings/).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Save this in Food & Family' })).toHaveAttribute('href', 'https://app.foodandfamily.app')
  })
})
```

- [ ] **Step 6: Run the tool UI test to verify it fails**

Run:

```bash
npm test -- src/components/tools/MealPlannerTool.test.tsx
```

Expected: FAIL because `MealPlannerTool.tsx` does not exist.

- [ ] **Step 7: Add tool UI and route**

Create `src/components/tools/MealPlannerTool.tsx`:

```tsx
'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Slider from '@mui/material/Slider'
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
                inputProps={{ min: 1, max: 10 }}
                onChange={(event) => setHouseholdSize(Number(event.target.value))}
              />
              <FormControl fullWidth>
                <InputLabel id="meal-style-label">Meal style</InputLabel>
                <Select
                  labelId="meal-style-label"
                  label="Meal style"
                  value={preference}
                  onChange={(event) => setPreference(event.target.value as MealPreference)}
                >
                  <MenuItem value="balanced">Balanced</MenuItem>
                  <MenuItem value="vegetarian">Vegetarian</MenuItem>
                  <MenuItem value="kid-friendly">Kid-friendly</MenuItem>
                </Select>
              </FormControl>
              <Stack spacing={1}>
                <Typography sx={{ color: 'text.primary', fontWeight: 700 }}>Max weeknight time: {maxMinutes} min</Typography>
                <Slider value={maxMinutes} min={20} max={60} step={5} onChange={(_, value) => setMaxMinutes(value as number)} />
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
                      {meal.minutes} min · {meal.servings} servings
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
```

Create `src/app/tools/meal-planner/page.tsx`:

```tsx
import type { Metadata } from 'next'
import MealPlannerTool from '@/components/tools/MealPlannerTool'

export const metadata: Metadata = {
  title: 'Free Meal Planner',
  description: 'Build a simple weekly family meal plan with this free Food & Family tool.',
}

export default function Page() {
  return <MealPlannerTool />
}
```

- [ ] **Step 8: Run meal planner tests**

Run:

```bash
npm test -- src/lib/meal-planner.test.ts src/components/tools/MealPlannerTool.test.tsx
```

Expected: PASS.

- [ ] **Step 9: Commit meal planner tool**

Run:

```bash
git add src/lib/meal-planner.ts src/lib/meal-planner.test.ts src/components/tools src/app/tools
git commit -m "feat: add free meal planner tool"
```

---

### Task 9: Remove Tailwind and Legacy Static Files

**Files:**
- Create: `src/lib/no-tailwind.test.ts`
- Delete: `index.html`
- Delete: `pricing.html`
- Delete: `privacy.html`
- Delete: `input.css`
- Delete: `output.css`
- Delete: `tailwind.config.js`
- Delete: `cookie.js`
- Delete: `assets/` if empty after screenshot move

- [ ] **Step 1: Write the failing no-Tailwind guard**

Create `src/lib/no-tailwind.test.ts`:

```ts
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('Tailwind removal guard', () => {
  it('does not depend on Tailwind packages or scripts', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
      scripts?: Record<string, string>
      dependencies?: Record<string, string>
      devDependencies?: Record<string, string>
    }
    const allDeps = {
      ...pkg.dependencies,
      ...pkg.devDependencies,
    }
    expect(allDeps.tailwindcss).toBeUndefined()
    expect(JSON.stringify(pkg.scripts ?? {})).not.toContain('tailwind')
  })

  it('removes legacy static html and tailwind files', () => {
    expect(existsSync('index.html')).toBe(false)
    expect(existsSync('pricing.html')).toBe(false)
    expect(existsSync('privacy.html')).toBe(false)
    expect(existsSync('input.css')).toBe(false)
    expect(existsSync('output.css')).toBe(false)
    expect(existsSync('tailwind.config.js')).toBe(false)
    expect(existsSync('cookie.js')).toBe(false)
  })
})
```

- [ ] **Step 2: Run the no-Tailwind guard to verify it fails**

Run:

```bash
npm test -- src/lib/no-tailwind.test.ts
```

Expected: FAIL because legacy HTML/CSS/Tailwind files still exist.

- [ ] **Step 3: Delete legacy files**

Run:

```powershell
Remove-Item -LiteralPath index.html
Remove-Item -LiteralPath pricing.html
Remove-Item -LiteralPath privacy.html
Remove-Item -LiteralPath input.css
Remove-Item -LiteralPath output.css
Remove-Item -LiteralPath tailwind.config.js
Remove-Item -LiteralPath cookie.js
if (Test-Path assets) { Remove-Item -LiteralPath assets -Recurse }
```

Expected: files are removed. Only run the recursive delete after confirming the screenshot has already moved to `public/assets/screenshots/`.

- [ ] **Step 4: Run the no-Tailwind guard to verify it passes**

Run:

```bash
npm test -- src/lib/no-tailwind.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit cleanup**

Run:

```bash
git add package.json package-lock.json src/lib/no-tailwind.test.ts index.html pricing.html privacy.html input.css output.css tailwind.config.js cookie.js assets public
git commit -m "chore: remove tailwind static site"
```

---

### Task 10: Full Verification and Browser QA

**Files:**
- No new files.

- [ ] **Step 1: Run the full automated verification suite**

Run:

```bash
npm run verify
```

Expected: lint, typecheck, tests, and production build all pass.

- [ ] **Step 2: Start the local dev server**

Run:

```bash
npm run dev
```

Expected: Next reports a local URL, usually `http://localhost:3000`.

- [ ] **Step 3: Verify routes in the browser**

Use the in-app browser to inspect:

```text
http://localhost:3000/
http://localhost:3000/pricing
http://localhost:3000/privacy
http://localhost:3000/recipes
http://localhost:3000/meal-plans
http://localhost:3000/tools/meal-planner
```

Expected:

- No route shows `.html` in internal navigation.
- Home page screenshot renders.
- Header and footer links work.
- Cookie banner accepts and declines.
- Pricing and privacy content is readable on desktop and mobile.
- Meal planner updates its plan after form changes.
- No visible text overlaps at mobile width around 390 px or desktop width around 1440 px.

- [ ] **Step 4: Commit any QA fixes**

If browser QA finds layout or runtime issues, fix with the smallest targeted code change, run the specific failing test or verification command again, then commit:

```bash
git add .
git commit -m "fix: polish next mui marketing qa"
```

- [ ] **Step 5: Final status check**

Run:

```bash
git status --short
```

Expected: clean working tree.
