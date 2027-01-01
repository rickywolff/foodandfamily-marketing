// Our public meal plans. Each belongs to one collection and has five dinners.
import { addWeek, APP } from '../lib/site'

export interface Collection { slug: string; name: string; title: string; adjective: string; intro: string }
/** `link` is the end of the address of the same week in the app, where people add it to their own plan. New plans don't need one. */
export interface Plan { link?: string; slug: string; collection: string; title: string; line: string; why: string[]; days: string[] }

export const collections: Collection[] = [
  { slug: 'winter', name: 'Winter', title: 'Winter meal plans', adjective: 'winter', intro: 'Five warm dinners a week with leeks, squash, kale, cauliflower and Brussels sprouts. Pick soups, family dinners or a week without meat.' },
  { slug: 'family', name: 'Family dinners', title: 'Family meal plans', adjective: 'family', intro: 'Five dinners a week for adults and children, with recipes and one grocery list. Everyone eats the same meal.' },
  { slug: 'high-protein', name: 'High protein', title: 'High-protein meal plans', adjective: 'high-protein', intro: 'Five dinners a week with at least 35 grams of protein a portion. You see the calories and protein for every dinner.' },
  { slug: 'vegetarian', name: 'Vegetarian', title: 'Vegetarian meal plans', adjective: 'vegetarian', intro: 'Five filling dinners a week without meat or fish, with beans, eggs, cheese and tofu.' },
  { slug: 'healthy', name: 'Healthy', title: 'Healthy meal plans', adjective: 'healthy', intro: 'Five dinners a week with 600 calories or less a portion, for more fiber, more protein or an easy start with the family.' },
  { slug: 'budget', name: 'Budget', title: 'Budget meal plans', adjective: 'budget', intro: 'Five dinners a week from beans, lentils, eggs, potatoes and cabbage. One grocery list, and packs that get finished.' },
]

export const plans: Plan[] = [
  {
    slug: 'winter-family-week', collection: 'winter', title: 'Winter dinners for the family',
    line: 'Creamy leek pasta, mac and cheese, and a beef stew for the end of the week.',
    why: ['All five suit children, and each portion has at least 25 grams of protein.', 'Chicken and fresh sausages come first. Split peas and smoked sausage can wait until Thursday.', 'The beef stew simmers for almost two hours without much help from you. Buy the beef on Thursday, or freeze it.'],
    days: ['creamy-chicken-leek-pasta', 'sausage-sprouts-traybake', 'cauliflower-mac-cheese', 'split-pea-soup', 'beef-stew'],
  },
  {
    slug: 'winter-soup-week', collection: 'winter', title: 'Winter soups for a week',
    line: 'Chicken noodle, potato and leek, squash, minestrone and Dutch pea soup.',
    why: ['Each soup is a whole dinner, with noodles, bread, beans or potatoes in it or next to it.', 'One bag of carrots goes into four soups, and one bunch of celery into three.', 'Three of the five have no meat.'],
    days: ['chicken-noodle-soup', 'potato-leek-soup', 'minestrone', 'butternut-squash-soup', 'split-pea-soup'],
  },
  {
    slug: 'vegetarian-winter-week', collection: 'winter', title: 'Vegetarian winter dinners',
    line: 'Roasted squash pasta, bean stew with kale, and a golden lentil pie.',
    why: ['Five dinners without meat or fish, built on winter vegetables, beans and lentils.', 'Kale goes into the first two dinners, so a big bag gets finished while it is fresh.', 'The two oven dishes come last, once the kale, spinach and mushrooms are used up.'],
    days: ['butternut-squash-kale-pasta', 'white-bean-kale-stew', 'polenta-mushrooms', 'cauliflower-mac-cheese', 'lentil-shepherds-pie'],
  },
  {
    slug: 'quick-family-week', link: 'd8516a8bd9a4900ed57b7fec659f8e0f', collection: 'family', title: 'Family dinners in 30 minutes',
    line: 'Tacos, pasta and burgers, all on the table within half an hour.',
    why: ['Every dinner takes 30 minutes or less, from the first onion to the table.', 'All five suit children, and the tacos and burgers let everyone build their own.', 'Two evenings stay free for leftovers, grandparents or takeaway.'],
    days: ['chicken-tacos', 'pesto-penne-broccoli', 'egg-fried-rice', 'smash-burgers', 'gnocchi-tomato-mozzarella'],
  },
  {
    slug: 'kids-favourites-week', link: '285f8f50b68ae334df33418e99863556', collection: 'family', title: 'Pizza, pancakes and pasta for kids',
    line: 'Five dinners that children often like, cooked from scratch.',
    why: ['Most dishes are familiar, and teriyaki and sweet and sour chicken are something new.', 'Pizza lands on Friday, because the dough needs time to rise.', 'Three of the five dinners have no meat.'],
    days: ['spaghetti-pomodoro', 'teriyaki-chicken-bowl', 'apple-pannenkoeken', 'sweet-sour-chicken', 'pizza-margherita'],
  },
  {
    slug: 'comfort-week', link: 'a5735367198d02327c9cd4703ada278e', collection: 'family', title: 'Comfort food for cold evenings',
    line: 'Lasagne, roast chicken and Dutch mashed potatoes with kale.',
    why: ['Warm, filling dinners that suit children and adults.', 'Lasagne serves six, so there may be lunch left for the next day.', 'The oven does most of the work on two of the five evenings.'],
    days: ['lemon-rosemary-chicken', 'kale-stamppot', 'chicken-stroganoff', 'butter-chicken', 'lasagne'],
  },
  {
    slug: 'quick-high-protein-week', link: 'cfe2db6001812a84fe183977703220f8', collection: 'high-protein', title: 'High protein in 30 minutes',
    line: 'Fajitas, fish tacos and curry with at least 35 grams of protein a portion.',
    why: ['Each portion has 35 to 45 grams of protein.', 'Nothing takes longer than 30 minutes, so it fits after training.', 'Fish, shrimp, beef and chicken take turns, so the week never tastes the same.'],
    days: ['beef-broccoli', 'tuna-white-bean-salad', 'chicken-fajitas', 'coconut-shrimp-curry', 'fish-tacos'],
  },
  {
    slug: 'high-protein-family-week', link: '495b95dd48b53a60774feecf42b1afe5', collection: 'high-protein', title: 'High protein for the whole family',
    line: 'Burgers, bolognese and enchiladas with 40 grams or more a portion.',
    why: ['Each portion has 40 to 45 grams of protein.', 'All five suit children, so nobody has to cook a separate meal.', 'Every dinner is ready within 45 minutes.'],
    days: ['teriyaki-chicken-bowl', 'spaghetti-bolognese', 'vietnamese-caramel-chicken', 'chicken-enchiladas', 'smash-burgers'],
  },
  {
    slug: 'cook-once-week', link: '1ec0e667adedf23ce87c07939df810fe', collection: 'high-protein', title: 'High protein with leftovers for lunch',
    line: 'Stews, curries and bowls to make double and take to work.',
    why: ['Each portion has 39 to 48 grams of protein, tonight and at lunch.', 'These are dishes to cook in a bigger pan and warm up the next day.', 'Make double and five dinners also cover five lunches.'],
    days: ['chicken-tortilla-soup', 'keema-matar', 'beef-burrito-bowl', 'tandoori-chicken', 'chicken-cacciatore'],
  },
  {
    slug: 'quick-vegetarian-week', link: 'b12150e447157d968d39634bbc0d80d7', collection: 'vegetarian', title: 'Vegetarian dinners in 30 minutes',
    line: 'Curry, noodles and quesadillas with at least 20 grams of protein a portion.',
    why: ['Every dinner has 20 grams of protein or more, from beans, eggs, cheese and tofu.', 'All five are ready within 30 minutes.', 'Chickpeas, beans and noodles come from the cupboard, so there is less to buy fresh.'],
    days: ['chana-masala', 'bean-quesadillas', 'zucchini-frittata', 'palak-paneer', 'sesame-tofu-noodles'],
  },
  {
    slug: 'vegetarian-kids-week', link: '867409a7fb57986b0fdb73c057e5461a', collection: 'vegetarian', title: 'Vegetarian dinners for kids',
    line: 'Fried rice, quesadillas and pancakes, ready in 35 minutes or less.',
    why: ['All five suit children and have no meat or fish.', 'Every dinner takes 35 minutes or less.', 'Five different bases, from pasta to rice, so nothing feels repeated.'],
    days: ['egg-fried-rice', 'spaghetti-pomodoro', 'bean-quesadillas', 'gnocchi-tomato-mozzarella', 'apple-pannenkoeken'],
  },
  {
    slug: 'vegetarian-comfort-week', link: 'cfdc51d72edaf5b6a898f338f95e53b9', collection: 'vegetarian', title: 'Vegetarian comfort food',
    line: 'Chili, risotto and lentil curry for cold evenings.',
    why: ['Five warm, filling dinners from one pan each.', 'Every dinner is ready within 45 minutes.', 'Beans and lentils make it filling, and dried or canned they keep for months.'],
    days: ['black-bean-chili', 'mushroom-risotto', 'red-lentil-dal', 'minestrone', 'peanut-sweet-potato-curry'],
  },
  {
    slug: 'high-fiber-week', link: '2b06d98df1e558d931f2064e66520ebe', collection: 'healthy', title: 'High-fiber dinners for a week',
    line: 'Fish tacos, soups and bean chili with at least 11 grams of fiber a portion.',
    why: ['Each portion has 11 to 23 grams of fiber. The daily value on US food labels is 28 grams.', 'Beans and lentils fill you up, at about 500 calories or less a portion.', 'The fresh fish comes first. By Friday you cook mostly from cans.'],
    days: ['fish-tacos', 'white-bean-kale-stew', 'chicken-tortilla-soup', 'lentil-soup', 'black-bean-chili'],
  },
  {
    slug: 'high-protein-under-600-calories', link: '13a4fd2a7f1340be78d1b2004d8d6d92', collection: 'healthy', title: 'High protein under 600 calories',
    line: 'Fish stew, chicken bowls and enchiladas with at least 35 grams of protein a portion.',
    why: ['Each portion has 35 to 45 grams of protein and fewer than 600 calories.', 'Chicken, cod and canned tuna do the work. You need no protein powder or special products.', 'The roast chicken is on Friday. Buy it on Thursday or take it from the freezer.'],
    days: ['moqueca', 'teriyaki-chicken-bowl', 'tuna-white-bean-salad', 'chicken-enchiladas', 'chicken-cabbage-traybake'],
  },
  {
    slug: 'healthy-family-week', link: '3666a1ecd001f509c13a00df0dd2fe31', collection: 'healthy', title: 'Healthy dinners for the whole family',
    line: 'Roast chicken, fried rice and baked potatoes, all under 600 calories a portion.',
    why: ['All five suit children, so everyone eats the same dinner.', 'Every dinner has vegetables or beans in it, and at least 5 grams of fiber a portion.', 'Four of the five have no meat, which also keeps the groceries simple.'],
    days: ['chicken-cabbage-traybake', 'egg-fried-rice', 'gnocchi-tomato-mozzarella', 'lentil-soup', 'baked-potatoes-chili-beans'],
  },
  {
    slug: 'cheap-family-week', link: 'd295df70b7bda24762052464b4394e6e', collection: 'budget', title: 'Cheap family dinners for a week',
    line: 'Tuna pasta bake, cabbage stir-fry and baked potatoes that children can eat too.',
    why: ['Potatoes, cabbage, lentils and beans fill the plates. Only two of the five dinners have meat.', 'One green cabbage makes two dinners, so no half is left in the fridge.', 'All five suit children and fill four plates.'],
    days: ['beef-cabbage-stir-fry', 'cabbage-sausage-skillet', 'tuna-pasta-bake', 'baked-potatoes-chili-beans', 'lentil-shepherds-pie'],
  },
  {
    slug: 'cheap-vegetarian-week', link: 'a79664fda68db438ebaa43b2eaa2b615', collection: 'budget', title: 'Cheap vegetarian dinners',
    line: 'Shakshuka, lentil soup and pasta with chickpeas, without meat or fish.',
    why: ['Eggs, lentils and chickpeas bring the protein, with 17 to 29 grams a portion.', 'One bag of carrots goes into three dinners, and one bunch of celery into two.', 'Dried lentils and cans keep for months, so you can buy them when they are on offer.'],
    days: ['shakshuka', 'egg-fried-rice', 'red-lentil-dal', 'chickpea-pasta-soup', 'lentil-soup'],
  },
  {
    slug: 'pantry-week', link: '2f11c91fe191c48d6ab1d92226801023', collection: 'budget', title: 'Dinners from canned beans and pasta',
    line: 'Curry, chili and spaghetti for a week when you hardly want to shop.',
    why: ['Canned beans, tomatoes and tuna, pasta and rice are the base of all five.', 'Most of the fresh food keeps for a week or longer, such as onions, garlic and limes.', 'Every dinner is ready within 45 minutes, and three take 25 minutes or less.'],
    days: ['tuna-white-bean-salad', 'chana-masala', 'bean-quesadillas', 'spaghetti-pomodoro', 'black-bean-chili'],
  },
]
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
/** Shows the week in the app, with a button to add it. The link stays through sign-in. Without a `link`, the app reads the five recipes from our pages. */
export const add = (plan: Plan) => ({
  href: plan.link ? `${APP}/shared/${plan.link}` : addWeek([...plan.days, '', ''], 4, plan.slug),
  button: 'Add this week to my plan',
})
export const planPath = (plan: Plan) => `/meal-plans/${plan.collection}/${plan.slug}`
