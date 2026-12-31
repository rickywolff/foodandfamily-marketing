# Food & Family website

The website on foodandfamily.app: a static [Astro](https://astro.build) site with Tailwind, hosted on Vercel.

- `npm run dev` starts it, `npm run build` checks and builds it.
- Recipes: `src/content/recipes.json`. Meal plans: `src/content/plans.ts`. Legal text: `src/lib/legal.ts`.
- `scripts/photos.mjs` fetches the large food photos while publishing. The small copies in `src/assets/food` are enough to work with.
- Pinterest: `src/lib/pins.ts` makes a tall picture for every plan and dinner. Pinterest reads `/pins/meal-plans.xml` and `/pins/recipes.xml`, one for each board.
- Why the site looks and reads as it does: `docs/content-strategy.md`.
- A push to a branch makes a private preview. `master` is the live website.

## Google Analytics and cookies

`ANALYTICS` in `src/lib/site.ts` holds the measurement ID; leave it empty to switch Google off. The question is in `src/components/Cookies.astro`. Keep these true, because the privacy policy (`src/lib/legal.ts`) promises them: nothing from Google loads before a yes, ads can be left out with "Only statistics", Decline is as easy as Accept, foods people pick are never sent, and data retention in the Google account is 14 months at most.
