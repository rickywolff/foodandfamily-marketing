# Content strategy

The website has one job: bring people to Food & Family. Judge it by **households that plan a second week**, then by sign-ups per page. Visits alone don't count.

## How we win

There are many recipe apps and they all say the same. We don't win on claims. We win because every page is more useful, more beautiful and faster than the page it competes with.

1. **Own the question, not the category.** Nobody looks for a recipe app at six o'clock. They wonder what to eat tonight. Every page answers that.
2. **Give the whole thing away.** A visitor gets the plan, the recipes and the grocery list without an account. The app is for doing it together, and for next week.
3. **Make what an answer box can't.** Google and the assistants answer facts themselves. They can't show 72 dinners, let you tap what's in your fridge or put a week in your kitchen. So a page starts with something to do, and the facts stand beside it.
4. **Meet people inside ChatGPT and Claude.** Show a real task from start to finish, not "AI-powered".
5. **Move fast when a door opens.** Mealime closed on 21 October 2026. A page for its users comes before ten general articles.

## Before a page goes live

- Would someone send it to a friend? If not, make it better or leave it out.
- Can they do something in the first screen of a phone?
- Is there something only we have: our photos, plans, picker or the app itself?
- Is every number counted or sourced? No made-up reviews, users or results.
- Does it link up to its hub, sideways to related pages, and down to a recipe or plan?
- One h1, own title and description, structured data that matches the page, first picture within 2.5 seconds on a slow phone.

## Structure

| Hub | Pages under it | For whom |
|---|---|---|
| `/kitchen` | One page per food: dinners that use it up, how long it keeps, what to use instead | Someone with half a cabbage |
| `/meal-plans` | Collections (family, high protein, vegetarian, healthy, budget, and a season such as winter) with weeks | Someone who doesn't want to think |
| `/weekly-meal-planner` | One page: a week that fits your household, with groceries, to share or print | Someone who wants to choose |
| `/recipes` | One page per recipe | Someone who searches a dish |
| `/chatgpt-and-claude` | ChatGPT, Claude, one page per skill, MCP | People who already ask an assistant |
| `/families`, `/meal-prep` | Audience pages, also for ads | Households, fit people |
| `/blog` | Articles that belong to one of the hubs | Seasons, questions, comparisons |

Recipes link to their foods and plans. Foods link to recipes and plans. An article always links to a food, a plan and a recipe.

A new recipe goes in `src/content/recipes.json`, with its photo in `src/assets/food` and in our app's public storage under `recipes/starters`. Then its page can offer it for the app by itself. Name in `hides` what a ready-made ingredient often holds, such as wheat in smoked sausage, because the app uses it for its diet tags.

A food gets a page once three of our dinners use it. A plan gets a page when it answers a different need. No pages that only swap a word.

## The blog

An article is one file in `src/content/blog`, with a hub, recipes, foods, plans and a date. The links back from those pages, the structured data and the feed are made by themselves. Every article starts with a short answer and ends with real questions, both in the front matter. Its title and address use the words people search for. Blocks to use in the text: `Dishes`, `Prompt`, `Keeps`, `Portions`, `Fiber` and `ProteinPrices`. Start with seasons, moving from another app, and what people search for according to Search Console. Fewer and better: one strong article a week at most, read by a person before it goes live.

## Getting seen

1. **Search:** Search Console from day one. Every two weeks: improve pages that show on places 5 to 20 before making new ones.
2. **Bing and assistants that use it:** `.github/workflows/indexnow.yml` tells them about our pages each time new content goes live.
3. **Pinterest:** a pin for each plan and recipe, from the same photos.
4. **Directories:** Claude, ChatGPT, the MCP registry, Glama and Smithery.
5. **Links:** an "Add to Food & Family" button for food bloggers, and weeks by coaches and creators under their own name.
6. **Ads:** small tests on meal plan searches, straight to a matching plan. Labels in the link (`utm_…`) travel along to sign-up. Only once sign-up works for everyone. Spending is Ricky's decision.

New websites usually need months before Google sends many visitors. Ads and directories fill that time.

## Words

Plain and short. Say what someone gets, then stop. **Every headline makes sense by itself to someone who has never heard of the app.** No riddles, no "the others", no wordplay that needs the text below it. Prefer a verb and the thing: "Share one shopping list". Households first; meal prep and protein have their own pages. AI is a way to get dinner planned, never the headline. Pages don't say how they were made.

## Not now

Generated pages in bulk, general food news, an API page before there is a public API, a documentation section, pop-ups, paid directories.
