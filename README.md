# Food & Family website

The website on foodandfamily.app: a static [Astro](https://astro.build) site with Tailwind, hosted on Vercel.

- `npm run dev` starts it, `npm run build` checks and builds it.
- Recipes: `src/content/recipes.json`. Meal plans: `src/content/plans.ts`. Legal text: `src/lib/legal.ts`.
- `scripts/photos.mjs` fetches the large food photos while publishing. The small copies in `src/assets/food` are enough to work with.
- Why the site looks and reads as it does: `docs/content-strategy.md`.
- A push to a branch makes a private preview. `master` is the live website.

## Google Analytics and cookies

Set `ANALYTICS` in `src/lib/site.ts` to the measurement ID (`G-…`) to switch it on. The cookie question, the "Cookies" link in the footer and the lines in the privacy policy appear with it. To try it without an ID: `PUBLIC_ANALYTICS=G-TEST npm run build`. Nothing from Google may load before a yes, and no and yes stay equally easy.

Before switching it on, the privacy policy needs this to be true in the Google Analytics account: the data processing terms are accepted, data sharing with Google is off, and data retention is 2 or 14 months. Set `UPDATED` in `src/lib/legal.ts` to that day.
