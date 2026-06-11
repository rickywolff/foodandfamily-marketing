# Next MUI Marketing Migration Design

## Decision

Rebuild the marketing website as a separate Next.js App Router site using Material UI and Material Design 3-inspired theme tokens copied from the main Food & Family app. The marketing site stays in this repository and remains deployed as its own Vercel project.

The main app remains in `rickywolff/recipe-app` at `app.foodandfamily.app`. The marketing site becomes the public growth surface at `foodandfamily.app`: landing pages, pricing, privacy, SEO recipe content, public meal-plan content, and free acquisition tools.

## Goals

- Remove `.html` URLs by using framework routes such as `/pricing` and `/privacy`.
- Remove Tailwind completely from the marketing repository.
- Match the main app's Material UI visual language closely enough that moving between marketing and product feels natural.
- Give the marketing site a path to publish recipe and meal-plan SEO pages.
- Give the marketing site a path to host free tools that encourage sign-up for the main app.
- Keep the marketing site small, public, and easy to reason about.

## Non-Goals

- Do not merge the marketing site into the main app yet.
- Do not create a monorepo yet.
- Do not build authenticated product features in the marketing site.
- Do not add a shared package until duplicated theme or data code becomes painful.
- Do not expose private recipes, households, user profiles, or authenticated app data.

## Architecture

The marketing site will be a standalone Next.js App Router application deployed on Vercel. It will use server-rendered routes for marketing and SEO content, plus narrow client components for interactive free tools.

Initial route shape:

- `/` for the landing page.
- `/pricing` for pricing.
- `/privacy` for the privacy policy.
- `/recipes` for recipe SEO index pages.
- `/recipes/[slug]` for evergreen public recipe pages.
- `/meal-plans` for public meal-plan SEO content.
- `/meal-plans/[slug]` for public meal-plan pages.
- `/tools/meal-planner` for the first free tool.

The public pages will link to `https://app.foodandfamily.app` for sign-up, login, and saved app workflows.

## UI Foundation

The site will use:

- `next`
- `react`
- `@mui/material`
- `@mui/icons-material`
- `@emotion/react`
- `@emotion/styled`
- `@mui/material-nextjs`

The marketing repository will copy the app's Material UI theme direction from `recipe-app`, especially:

- semantic app color tokens
- `ThemeProvider`
- `CssBaseline`
- rounded MUI buttons and chips
- surface, outline, and typography defaults
- Plus Jakarta Sans as the core font

Tailwind files and generated CSS will be removed after the Next/MUI scaffold is in place.

## Data Strategy

The marketing site should read only public-safe data.

For early migration, it can start with static content and no database dependency. When SEO recipe or meal-plan pages are added, data should come from anonymous Supabase RPCs that return sanitized public data. This matches the main app's existing shared meal-plan pattern and keeps the marketing site independent from authenticated app routes.

The main app already has useful public patterns for shared meal plans and kitchen-assistant recipe shares. The marketing site should mirror those privacy boundaries rather than querying private app tables directly.

## SEO

Public content routes should support:

- route-specific metadata
- canonical URLs
- OpenGraph metadata
- JSON-LD where useful
- sitemap generation
- robots configuration

Recipe pages should use human-readable slugs, not opaque share IDs, when they are intended to rank in search. Existing app share URLs can remain share-first and can later redirect or canonicalize to marketing SEO pages if needed.

## Free Tools

Free tools should be public, useful without an account, and designed as acquisition paths into the app.

The first candidate is `/tools/meal-planner`:

- User enters household size, meal preferences, and weeknight constraints.
- Tool returns a simple sample weekly plan.
- User can copy the plan without an account.
- Strong CTA sends them to the main app to save the plan, generate shopping lists, and collaborate with household members.

The first implementation will be deterministic and client-side. Server or AI-backed generation can be added in a later project with rate limiting and abuse controls.

## Migration Plan Shape

Implementation should happen in small steps:

1. Add a Next.js + TypeScript + MUI scaffold while preserving current content.
2. Port shared layout, header, footer, cookie banner, and theme.
3. Rebuild `/`, `/pricing`, and `/privacy` as clean App Router pages.
4. Remove Tailwind configuration, input CSS, generated output CSS, and static `.html` pages.
5. Add simple index/stub routes for recipes, meal plans, and tools so navigation and URL ownership are established.
6. Add the first free tool after the base migration is stable.

## Testing And Verification

The migration should include:

- TypeScript checking.
- Production build verification.
- Route smoke tests for `/`, `/pricing`, and `/privacy`.
- Tests or static checks proving Tailwind is no longer installed or imported.
- Browser verification on desktop and mobile widths.

## Default Follow-Up Decisions

- Public recipe and meal-plan data will use anonymous Supabase RPCs.
- The first free tool will be deterministic and client-side.
- The first evergreen recipe SEO content should focus on family dinners and weeknight meals, because those align most directly with Food & Family's product promise.
