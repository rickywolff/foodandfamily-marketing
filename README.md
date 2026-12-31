# Food & Family website

The website on foodandfamily.app: a static [Astro](https://astro.build) site with Tailwind, hosted on Vercel.

- `npm run dev` starts it, `npm run build` checks and builds it.
- Recipes: `src/content/recipes.json`. Meal plans: `src/content/plans.ts`. Legal text: `src/lib/legal.ts`.
- `scripts/photos.mjs` fetches the large food photos while publishing. The small copies in `src/assets/food` are enough to work with.
- Why the site looks and reads as it does: `docs/content-strategy.md`.
- A push to a branch makes a private preview. `master` is the live website.
