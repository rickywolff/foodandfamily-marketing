// The jobs people can ask an assistant to do. The same skills as in plugin/skills of the app's repository.
export type Line = { me: string } | { say: string } | { dishes: { key: string; top: string; note: string }[] } | { list: string[] } | { done: string }
export interface Skill { slug: string; name: string; title: string; line: string; intro: string; label: string; chat: Line[]; after: { title: string; text: string; screen: 'plan' | 'shop' | 'recipes' | 'cook' }; ask: string[]; good: [string, string][] }

export const skills: Skill[] = [
  {
    slug: 'plan-our-week', name: 'Plan our week', title: 'Plan your week of dinners with Claude', line: 'A week of dinners from your own recipes, with quick ones on busy days.',
    intro: 'Tell Claude which days are busy and what food has to be used up. You get a week of dinners from your own recipes, and everyone at home sees it in the app.',
    label: "A chat about planning a week. After a yes, the dinners are in the household's plan.",
    chat: [
      { me: 'Plan our dinners for next week. Tuesday is busy, and the spinach has to go.' }, { say: "Here's a start, from your own recipes:" },
      { dishes: [{ key: 'palak-paneer', top: 'Mon', note: 'Uses the spinach' }, { key: 'tuna-white-bean-salad', top: 'Tue', note: '15 minutes' }, { key: 'black-bean-chili', top: 'Wed', note: 'Leftovers for Thursday' }] },
      { me: 'Looks good, add it!' }, { done: "Added to your household's plan" },
    ],
    after: { title: 'See the week on every phone at home.', text: 'Everyone opens the app and sees the dinners, how long they take and who cooks.', screen: 'plan' },
    ask: ['Plan our dinners for next week. We eat out on Friday.', 'Swap Wednesday for something with chicken.', 'Not tonight. Move dinner to tomorrow.', 'Keep this week, so we can plan it again.'],
    good: [['Your own recipes first', 'Claude suggests something new when you ask for it, or when none of your recipes fit.'], ['Allergies stay in the app', 'The app leaves out what someone can’t eat. Claude doesn’t see who has which allergy.'], ['Nothing is saved without your yes', 'You see the week first, and can still change it.']],
  },
  {
    slug: 'save-a-recipe', name: 'Save a recipe', title: 'Save a recipe from ChatGPT or Claude', line: 'Keep a recipe from the chat, with its amounts and steps.',
    intro: 'Ask Claude to save a recipe, and it’s in your app with amounts, steps and timers. From ChatGPT you can copy the text and paste it in the app.',
    label: 'A chat about saving a recipe. The lemon salmon traybake is saved for the household.',
    chat: [
      { me: 'That salmon with lemon and green beans sounds great. Save it for us.' }, { say: 'I wrote it out for four, with steps you can cook from:' },
      { dishes: [{ key: 'lemon-salmon-traybake', top: '45 minutes · 4 portions', note: '588 kcal · 32 g protein' }] }, { me: 'Yes, save it.' }, { done: "Saved in your household's recipes" },
    ],
    after: { title: 'Cook the saved recipe step by step.', text: 'Open it in the app to change the portions, start cooking or plan it for a day.', screen: 'cook' },
    ask: ['Save this recipe for us.', 'Make our lasagne without meat, and save it as a new one.', 'Save the recipe from this link.', 'Add to the chili that we use less cumin.'],
    good: [['A complete recipe', 'It has portions, times, exact amounts and clear steps.'], ['No duplicate recipes', 'Claude checks if you already have the dish, and asks what you want to do.'], ['Easy to change', 'Edit the recipe in the app or ask Claude. Everyone at home sees the new version.']],
  },
  {
    slug: 'meal-prep', name: 'Meal prep', title: 'Plan your meal prep with Claude', line: 'Several lunches from one evening of cooking.',
    intro: 'Tell Claude how many meals you need and when you cook. It picks dishes that keep well, works out the portions and plans the leftovers.',
    label: 'A chat about meal prep. A beef burrito bowl is cooked on Sunday and planned as leftovers for lunch.',
    chat: [
      { me: 'I cook on Sunday. Give me three lunches with at least 35 grams of protein.' }, { say: 'One pan covers it. Cook four portions:' },
      { dishes: [{ key: 'beef-burrito-bowl', top: 'Sunday · you cook', note: '39 g protein a portion' }, { key: 'beef-burrito-bowl', top: 'Mon, Tue, Wed · lunch', note: 'Leftovers, only warm up' }] }, { me: 'Perfect. And the groceries?' }, { done: 'Planned, and the groceries are on your list' },
    ],
    after: { title: 'See which days you eat leftovers.', text: 'The plan shows when you cook and when you only warm something up, with calories and protein for every portion.', screen: 'plan' },
    ask: ['Cook once on Sunday for four lunches.', 'Which of our recipes have the most protein?', 'What keeps well in the freezer?', 'Double the chili and plan the rest for Thursday.'],
    good: [['Dishes that keep well', 'Claude looks for stews, curries and bowls first, because they are still good the next day.'], ['The right number of portions', 'Claude works out how much to cook for everyone and every meal.'], ['Calories and protein', 'These come from the saved recipe, and are the same as in the app. They are estimates.']],
  },
  {
    slug: 'cook-with-what-we-have', name: 'Cook with what we have', title: 'Ask Claude what to cook with what you have', line: 'Dinners that use the food in your fridge.',
    intro: 'Tell Claude what’s in your fridge, or send a photo. It finds dinners in your own recipes that use it, and tells you what you still need.',
    label: 'A chat about using up food. Egg fried rice is planned for tonight.',
    chat: [
      { me: 'We have eggs, some peas and rice from yesterday. What can we make?' }, { say: 'Two of your recipes fit:' },
      { dishes: [{ key: 'egg-fried-rice', top: '25 minutes', note: 'You have almost everything' }, { key: 'keema-matar', top: '30 minutes', note: 'You still need ground beef' }] }, { me: 'Fried rice tonight!' }, { done: "Planned for tonight" },
    ],
    after: { title: 'Buy only what’s missing.', text: 'The dinner is in tonight’s plan, and you add only the missing ingredients to the shopping list.', screen: 'recipes' },
    ask: ['What can we eat with leeks and eggs?', 'Here is a photo of our fridge. Any ideas?', 'The chicken has to be used today.', 'Something quick with what is in the cupboard.'],
    good: [['A short choice', 'You get at most three dinners to choose from.'], ['Dinners you already know', 'Claude looks in your own recipes first, and suggests something new when none of them fit.'], ['Leftovers first', 'If there are leftovers in your plan, Claude mentions those before a new dish.']],
  },
  {
    slug: 'shopping-list', name: 'Shopping list', title: 'Fill your shopping list with Claude', line: 'The groceries for your planned dinners, on one shared list.',
    intro: 'Ask Claude for the groceries for this week. It adds them to the list you share at home, and leaves out basics such as oil and salt.',
    label: 'A chat about groceries. The missing items are added to the shared shopping list.',
    chat: [
      { me: 'Put the groceries for Monday to Wednesday on the list.' }, { say: 'This is what you need. I left out the oil, salt and cumin.' },
      { list: ['Spinach · 600 g', 'Paneer · 400 g', 'Canned tuna · 320 g', 'Black beans · 800 g'] }, { me: 'We have beans. Add the rest.' }, { done: 'Three things added to your shared list' },
    ],
    after: { title: 'Shop together from the same list.', text: 'The list is sorted by part of the shop. What one of you ticks off is ticked off on the other phone too.', screen: 'shop' },
    ask: ['Put the groceries for this week on the list.', 'Add milk, eggs and coffee.', 'What do we still need for the lasagne?', 'Take the onions off, we have plenty.'],
    good: [['One list for everyone', 'Claude changes the shopping list in the app, so everyone sees the same one.'], ['Amounts added up', 'If three dinners need onions, you see the total once.'], ['Ticked items stay visible', 'They stay on the list until you clear them, so you can see what’s already bought.']],
  },
]
export const skillPath = (skill: Skill) => `/chatgpt-and-claude/${skill.slug}`
export const MCP = 'https://app.foodandfamily.app/api/mcp'
/** Our page in Claude's directory, where people add Food & Family to Claude. */
export const CLAUDE = 'https://claude.ai/directory/food-and-family'
