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
