// The jobs people can ask an assistant to do. The same skills as in plugin/skills of the app's repository.
export type Line = { me: string } | { say: string } | { dishes: { key: string; top: string; note: string }[] } | { list: string[] } | { done: string }
export interface Skill { slug: string; name: string; title: string; line: string; intro: string; label: string; chat: Line[]; after: { title: string; text: string; screen: 'plan' | 'shop' | 'recipes' | 'cook' }; ask: string[]; good: [string, string][] }

export const skills: Skill[] = [
  {
    slug: 'plan-our-week', name: 'Plan our week', title: 'Plan your week of dinners in the chat', line: 'A week from your own recipes, with the busy days kept easy.',
    intro: 'Say which days are busy and what has to be used up. You get a week from the recipes your household already likes, and everyone sees it in the app.',
    label: "An example chat about planning a week. After a yes, the dinners are in the household's plan.",
    chat: [
      { me: 'Plan our dinners for next week. Tuesday is busy, and the spinach has to go.' }, { say: "Here's a start, from your own recipes:" },
      { dishes: [{ key: 'palak-paneer', top: 'Mon', note: 'Uses the spinach' }, { key: 'tuna-white-bean-salad', top: 'Tue', note: '15 minutes' }, { key: 'black-bean-chili', top: 'Wed', note: 'Leftovers for Thursday' }] },
      { me: 'Looks good, add it!' }, { done: "Added to your household's plan" },
    ],
    after: { title: 'It’s on every phone at home.', text: 'The week stands in the plan, with photos, times and who cooks. Your partner never has to open the chat.', screen: 'plan' },
    ask: ['Plan our dinners for next week. We eat out on Friday.', 'Swap Wednesday for something with chicken.', 'Not tonight. Move dinner to tomorrow.', 'Keep this week, so we can plan it again.'],
    good: [['It looks at your recipes first', 'New ideas only come when you ask for them, or when nothing fits.'], ['Allergies stay in the app', 'The app leaves out what someone can’t eat. The assistant doesn’t get to see who has which allergy.'], ['Nothing changes by itself', 'You see the week first. It is saved after your yes.']],
  },
  {
    slug: 'save-a-recipe', name: 'Save a recipe', title: 'Save a recipe from ChatGPT or Claude', line: 'The dish you just made up together, kept where you cook.',
    intro: 'A good recipe in a chat is gone by next week. Ask to save it, and it becomes a real recipe with amounts, steps and timers that your household can open.',
    label: 'An example chat about saving a recipe. The lemon salmon traybake is saved for the household.',
    chat: [
      { me: 'That salmon with lemon and green beans sounds great. Save it for us.' }, { say: 'I wrote it out for four, with steps you can cook from:' },
      { dishes: [{ key: 'lemon-salmon-traybake', top: '45 minutes · 4 portions', note: '588 kcal · 32 g protein' }] }, { me: 'Yes, save it.' }, { done: "Saved in your household's recipes" },
    ],
    after: { title: 'From the chat to the kitchen.', text: 'In the app it is a recipe like all your others: change the portions, cook step by step, or plan it for Thursday.', screen: 'cook' },
    ask: ['Save this recipe for us.', 'Make our lasagne without meat, and save it as a new one.', 'Save the recipe from this link.', 'Add to the chili that we use less cumin.'],
    good: [['Complete on its own', 'Portions, times, exact amounts and clear steps, so nobody has to scroll back through a chat.'], ['No doubles', 'It checks whether you already have the dish, and asks what you want.'], ['Yours to change', 'Edit it in the app or in the chat. Everyone at home sees the same version.']],
  },
  {
    slug: 'meal-prep', name: 'Meal prep', title: 'Plan your meal prep in the chat', line: 'One evening of cooking, and the lunches are done.',
    intro: 'Tell the assistant how many meals you need and when you cook. It picks dishes that keep well, works out the portions and plans the leftovers on the right days.',
    label: 'An example chat about meal prep. A beef burrito bowl is cooked on Sunday and planned as leftovers for lunch.',
    chat: [
      { me: 'I cook on Sunday. Give me three lunches with at least 35 grams of protein.' }, { say: 'One pan covers it. Cook four portions:' },
      { dishes: [{ key: 'beef-burrito-bowl', top: 'Sunday · you cook', note: '39 g protein a portion' }, { key: 'beef-burrito-bowl', top: 'Mon, Tue, Wed · lunch', note: 'Leftovers, only warm up' }] }, { me: 'Perfect. And the groceries?' }, { done: 'Planned, and the groceries are on your list' },
    ],
    after: { title: 'Leftovers get their own day.', text: 'The plan shows what you cook and what you only warm up, with calories and protein for every portion.', screen: 'plan' },
    ask: ['Cook once on Sunday for four lunches.', 'Which of our recipes have the most protein?', 'What keeps well in the freezer?', 'Double the chili and plan the rest for Thursday.'],
    good: [['Dishes that keep', 'Stews, curries and bowls come first. Crispy things don’t.'], ['The right number of portions', 'People times meals, added up for you.'], ['Real numbers', 'Calories and protein come from the saved recipe. They are estimates, and the same ones you see in the app.']],
  },
  {
    slug: 'cook-with-what-we-have', name: 'Cook with what we have', title: 'Cook with what you have, from the chat', line: 'Name what is in the fridge, or send a photo of it.',
    intro: 'Half a cauliflower and four eggs? Say so. The assistant looks through your own recipes for a dinner that uses them, and tells you what is still missing.',
    label: 'An example chat about using up food. Egg fried rice is planned for tonight.',
    chat: [
      { me: 'We have eggs, some peas and rice from yesterday. What can we make?' }, { say: 'Two of your recipes fit:' },
      { dishes: [{ key: 'egg-fried-rice', top: '25 minutes', note: 'You have almost everything' }, { key: 'keema-matar', top: '30 minutes', note: 'You still need ground beef' }] }, { me: 'Fried rice tonight!' }, { done: "Planned for tonight" },
    ],
    after: { title: 'Dinner, without the shop.', text: 'It stands in tonight’s plan. Only what is really missing goes on the list.', screen: 'recipes' },
    ask: ['What can we eat with leeks and eggs?', 'Here is a photo of our fridge. Any ideas?', 'The chicken has to be used today.', 'Something quick with what is in the cupboard.'],
    good: [['At most three choices', 'You asked for dinner, not for a list to study.'], ['Your recipes first', 'A new dish only when nothing of yours fits.'], ['It looks at the plan', 'Leftovers from yesterday come before anything new.']],
  },
  {
    slug: 'shopping-list', name: 'Shopping list', title: 'Fill your shopping list from the chat', line: 'From planned dinners to one shared list.',
    intro: 'Ask for the groceries for this week. They land on the list you share at home, sorted by part of the shop, without the oil and salt you already have.',
    label: 'An example chat about groceries. The missing items are added to the shared shopping list.',
    chat: [
      { me: 'Put the groceries for Monday to Wednesday on the list.' }, { say: 'This is what you need. I left out the oil, salt and cumin.' },
      { list: ['Spinach · 600 g', 'Paneer · 400 g', 'Canned tuna · 320 g', 'Black beans · 800 g'] }, { me: 'We have beans. Add the rest.' }, { done: 'Three things added to your shared list' },
    ],
    after: { title: 'One list, two people in the shop.', text: 'Tick something off and it is gone on the other phone too.', screen: 'shop' },
    ask: ['Put the groceries for this week on the list.', 'Add milk, eggs and coffee.', 'What do we still need for the lasagne?', 'Take the onions off, we have plenty.'],
    good: [['One list', 'The assistant changes the list in the app and doesn’t start a second one in the chat.'], ['Added up', 'Three dinners with onions make one line.'], ['Nothing disappears', 'Ticked items stay until you clear them, because someone may be in the shop.']],
  },
]
export const skillPath = (skill: Skill) => `/chatgpt-and-claude/${skill.slug}`
export const MCP = 'https://app.foodandfamily.app/api/mcp'
