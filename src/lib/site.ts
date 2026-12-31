export const APP_URL = 'https://app.foodandfamily.app'

export const ROUTES = {
  home: '/',
  pricing: '/pricing',
  privacy: '/privacy',
  terms: '/terms',
  support: '/support',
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
  { label: 'Terms', href: ROUTES.terms },
  { label: 'Support', href: ROUTES.support },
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
