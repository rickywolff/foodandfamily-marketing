// The kitchen guide. Storage times come from the official sources below. Where they differ we show the shorter time.
import { recipes, type Recipe } from '../lib/site'
import type { ImageMetadata } from 'astro'

export const sources = {
  gov: { name: 'FoodSafety.gov, cold food storage chart', url: 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts' },
  unl: { name: 'University of Nebraska-Lincoln, food storage', url: 'https://food.unl.edu/food-storage' },
  ndsu: { name: 'North Dakota State University, food storage guide', url: 'https://www.ndsu.edu/agriculture/extension/publications/food-storage-guide-answers-question' },
  keeper: { name: 'The Food Keeper, FMI and Cornell University', url: 'https://web1.augusta.edu/student-affairs/documents/foodkeeperbrochure.pdf' },
}

// A food gets a page once at least three of our dinners use it.
export interface Food {
  slug: string
  /** As in "What to cook with …". */
  name: string
  match: RegExp
  counter?: string
  fridge?: string
  freezer?: string
  /** When the times are about an opened can or cooked food. */
  state?: string
  tip: string
  swap: string
  source: keyof typeof sources
}

export const foods: Food[] = [
  { slug: 'spinach', name: 'spinach', match: /spinach/, fridge: '1 to 4 days', freezer: '10 to 12 months', tip: 'Tuck a sheet of kitchen paper in the bag. Damp leaves are the first to go slimy.', swap: 'Kale works in anything that simmers. Give it five more minutes.', source: 'ndsu' },
  { slug: 'carrot', name: 'carrots', match: /carrot/, fridge: '2 to 3 weeks', freezer: '10 to 12 months', tip: 'Twist off the green tops before you store them, because they pull the water out of the carrot.', swap: 'Parsnip or sweet potato, cut a little smaller.', source: 'unl' },
  { slug: 'bell-pepper', name: 'bell peppers', match: /bell pepper/, fridge: '4 to 5 days', freezer: '6 to 8 months', tip: 'Slice what is left and freeze it flat. It goes straight from the freezer into a hot pan.', swap: 'Zucchini in a stir-fry, tomatoes in a sauce.', source: 'keeper' },
  { slug: 'broccoli', name: 'broccoli', match: /broccoli/, fridge: '3 to 5 days', freezer: '10 to 12 months', tip: 'Keep the stem. Peel it, slice it thin and cook it along with the florets.', swap: 'Green beans or cauliflower, with the same cooking time.', source: 'unl' },
  { slug: 'mushrooms', name: 'mushrooms', match: /mushroom/, fridge: '3 to 7 days', freezer: '10 to 12 months', tip: 'Keep them dry and in paper. Only wash them right before you cook.', swap: 'Eggplant in small cubes, for the same bite.', source: 'ndsu' },
  { slug: 'zucchini', name: 'zucchini', match: /zucchini/, fridge: '4 to 5 days', freezer: '10 to 12 months', tip: 'Grate the last piece into a pasta sauce. Nobody will notice it.', swap: 'Eggplant or bell pepper.', source: 'unl' },
  { slug: 'tomato', name: 'tomatoes', match: /(?<!canned )(?<!cherry )tomato(es)?$|cherry tomato/, counter: 'Until ripe, then about 7 days', fridge: '2 to 3 days once ripe', freezer: '2 months', tip: 'Leave them on the counter. The fridge takes away their taste.', swap: 'Canned tomatoes, for everything that gets cooked.', source: 'keeper' },
  { slug: 'onion', name: 'onions', match: /^onion|red onion/, counter: '1 month', fridge: '2 months', freezer: '10 to 12 months', tip: 'Keep them dark and dry, and away from potatoes. Together they both spoil faster.', swap: 'Leek or spring onion, for a milder taste.', source: 'unl' },
  { slug: 'potato', name: 'potatoes', match: /(?<!sweet )potato/, counter: '1 month', freezer: '10 to 12 months, once cooked', tip: 'Dark, dry and cool is best, but not in the fridge.', swap: 'Sweet potato, which cooks a little faster.', source: 'unl' },
  { slug: 'cucumber', name: 'cucumber', match: /cucumber/, fridge: '4 to 5 days', freezer: "Doesn't freeze well", tip: 'Slice what is left and cover it with vinegar, a pinch of sugar and salt. That makes a quick pickle for tomorrow.', swap: 'Radish or raw zucchini, for the crunch.', source: 'keeper' },
  { slug: 'green-beans', name: 'green beans', match: /green beans/, fridge: '3 to 4 days', freezer: '8 months', tip: 'Boil them for two minutes and cool them in cold water before you freeze them, so they stay green.', swap: 'Broccoli or snow peas.', source: 'keeper' },
  { slug: 'lettuce', name: 'lettuce', match: /lettuce/, fridge: '3 to 7 days', freezer: "Doesn't freeze well", tip: 'Limp leaves come back after ten minutes in ice water.', swap: 'Thinly sliced cabbage, which keeps longer too.', source: 'unl' },
  { slug: 'avocado', name: 'avocado', match: /avocado/, counter: 'Until ripe', fridge: '3 to 4 days once ripe', tip: 'Leave the stone in the half you keep, squeeze lime over it and cover it tightly.', swap: 'Hummus or a spoon of thick yogurt, for the creaminess.', source: 'unl' },
  { slug: 'lime', name: 'limes', match: /^limes?$/, counter: '10 days', fridge: '1 to 2 weeks', tip: 'Roll it under your hand before you cut it, and you get more juice out.', swap: 'Lemon, or a splash of rice vinegar.', source: 'keeper' },
  { slug: 'lemon', name: 'lemon', match: /^lemons?$|lemon juice/, counter: '10 days', fridge: '1 to 2 weeks', tip: 'Freeze leftover juice in an ice cube tray. One cube is about a tablespoon or two.', swap: 'Lime, or a little white wine vinegar.', source: 'keeper' },
  { slug: 'cilantro', name: 'cilantro', match: /cilantro/, fridge: '1 week', freezer: '1 to 2 months', tip: 'Stand it in a glass of water like flowers. Chop the stems too, because they have the most taste.', swap: 'Parsley with a squeeze of lime.', source: 'keeper' },
  { slug: 'basil', name: 'basil', match: /basil/, fridge: '7 to 10 days', freezer: '1 to 2 months', tip: 'Too much of it? Blend it with olive oil and freeze it in small portions.', swap: 'Parsley, or a teaspoon of dried oregano in a sauce.', source: 'keeper' },
  { slug: 'chicken-breast', name: 'chicken breast', match: /chicken breast/, fridge: '1 to 2 days', freezer: '9 months', tip: 'Cook it until the middle reaches 74°C (165°F). Slice leftovers cold for tomorrow’s lunch.', swap: 'Chicken thighs, which stay juicier, or firm tofu.', source: 'gov' },
  { slug: 'chicken-thighs', name: 'chicken thighs', match: /chicken thigh/, fridge: '1 to 2 days', freezer: '9 months', tip: 'Freeze them flat, side by side. They thaw in the fridge overnight.', swap: 'Chicken breast, with a few minutes less in the pan.', source: 'gov' },
  { slug: 'ground-beef', name: 'ground beef', match: /ground beef/, fridge: '1 to 2 days', freezer: '3 to 4 months', tip: 'Not cooking it in time? Fry it now with an onion and freeze that. It is half a dinner.', swap: 'Lentils or black beans in sauces, chilis and tacos.', source: 'gov' },
  { slug: 'white-fish', name: 'cod and white fish', match: /cod fillet/, fridge: '1 to 2 days', freezer: '6 to 8 months', tip: 'It is done when it flakes with a fork. That takes minutes, so add it last.', swap: 'Any firm white fish, or shrimp.', source: 'keeper' },
  { slug: 'egg', name: 'eggs', match: /^eggs?$/, fridge: '3 to 5 weeks', freezer: "Don't freeze them in the shell", tip: 'Keep them in their box on a shelf. The door of the fridge gets warm every time it opens.', swap: 'Soft tofu, in a scramble.', source: 'gov' },
  { slug: 'cheddar', name: 'cheddar', match: /cheddar/, fridge: '3 to 4 weeks, once open', freezer: '6 months', tip: 'Grate the end of the block and freeze it. It melts just as well.', swap: 'Any cheese that melts, such as Gouda.', source: 'keeper' },
  { slug: 'yogurt', name: 'yogurt', match: /yogurt/, fridge: '1 to 2 weeks', freezer: '1 to 2 months', tip: 'The water on top belongs to it. Stir it back in.', swap: 'Sour cream, or coconut milk in a curry.', source: 'ndsu' },
  { slug: 'chickpeas', name: 'chickpeas', match: /chickpea/, state: 'Opened can', fridge: '3 to 4 days', tip: 'Move them out of the can into a closed box. Roast what is left with paprika as a snack.', swap: 'White beans or butter beans.', source: 'ndsu' },
  { slug: 'black-beans', name: 'black beans', match: /black beans/, state: 'Opened can', fridge: '3 to 4 days', tip: 'Rinse them first, which washes away a good part of the salt.', swap: 'Kidney beans or pinto beans.', source: 'ndsu' },
  { slug: 'canned-tomatoes', name: 'canned tomatoes', match: /canned tomatoes|passata/, state: 'Opened can', fridge: '5 to 7 days', tip: 'Half a can left? Freeze it in a box and it is the start of the next sauce.', swap: 'Fresh ripe tomatoes, simmered a little longer.', source: 'keeper' },
  { slug: 'coconut-milk', name: 'coconut milk', match: /coconut milk/, state: 'Opened can', fridge: '3 to 4 days', tip: 'Shake the can before you open it, because the cream floats to the top.', swap: 'Cream, with a pinch of sugar.', source: 'keeper' },
  { slug: 'rice', name: 'rice', match: /^(basmati )?rice$/, state: 'Cooked', fridge: 'Best within 1 day', freezer: '1 to 2 months', tip: 'Put cooked rice in the fridge within two hours, and heat it until it steams. Cold rice from yesterday makes the best fried rice.', swap: 'Couscous, noodles or potatoes.', source: 'keeper' },
  { slug: 'cabbage', name: 'cabbage', match: /cabbage/, fridge: '1 to 2 weeks', freezer: '10 to 12 months', tip: 'Leave the outer leaves on and wrap the cut side tightly. Slice off the dry edge next time, and the rest is still crisp.', swap: 'Brussels sprouts or kale when you cook it, lettuce when you eat it raw.', source: 'unl' },
  { slug: 'celery', name: 'celery', match: /celery/, fridge: '1 to 2 weeks', freezer: '10 to 12 months', tip: 'Chop what is left with onion and carrot and freeze it in a bag. That is the start of your next soup.', swap: 'Fennel, or a bit more carrot and onion in a soup.', source: 'unl' },
  { slug: 'spring-onion', name: 'spring onions', match: /spring onion/, fridge: '1 to 2 weeks', freezer: '10 to 12 months', tip: 'Stand them in a glass with a little water. The green tops even grow back.', swap: 'Chives, or a little finely sliced red onion.', source: 'keeper' },
  { slug: 'peas', name: 'peas', match: /^peas/, state: 'Thawed', fridge: '3 to 4 days', freezer: '8 months', tip: 'Keep a bag in the freezer and pour out what you need. They only take two or three minutes in a hot pan.', swap: 'Green beans cut small, or edamame.', source: 'keeper' },
  { slug: 'lentils', name: 'lentils', match: /lentil/, state: 'Cooked', fridge: '3 to 4 days', freezer: '6 months', tip: 'Cook twice as many as you need and freeze half. Brown lentils hold their shape, red ones melt into a sauce.', swap: 'Canned beans, or ground beef in a pasta sauce.', source: 'unl' },
  { slug: 'white-beans', name: 'white beans', match: /white beans/, state: 'Opened can', fridge: '3 to 4 days', tip: 'Mash what is left with olive oil, lemon and garlic. That is a spread for tomorrow’s bread.', swap: 'Chickpeas or butter beans.', source: 'ndsu' },
  { slug: 'kale', name: 'kale', match: /kale/, fridge: '1 to 4 days', freezer: '10 to 12 months', tip: 'Pull the leaves off the thick stems before you cook them. Slice the stems thin and give them five minutes longer.', swap: 'Spinach, added at the very end, or green cabbage.', source: 'ndsu' },
  { slug: 'leek', name: 'leeks', match: /leek/, fridge: '1 to 2 weeks', freezer: '10 to 12 months', tip: 'Cut them open before you wash them, because sand hides between the layers. Most of the green part is good in soup.', swap: 'Onions, or spring onions when it cooks for a short time.', source: 'keeper' },
]

const LINE = /^([\d.]+)\s+(?:(kg|g|ml|l|tbsp|tsp|bunch|cloves?|stalks?|slices?|sprigs?)\s+)?(.+)$/
const part = (line: string) => LINE.exec(line.toLowerCase())?.[3] ?? line.toLowerCase()
export const foodIn = (line: string) => foods.find((food) => food.match.test(part(line)))
export const uses = (dish: Recipe, food: { match: RegExp }) => dish.ingredients.some((line) => food.match.test(part(line)))
/** Quickest dishes first. */
export const dishesWith = (food: Food) => recipes.filter((dish) => dish.meal !== 'breakfast' && uses(dish, food)).sort((a, b) => a.prep + a.cook - b.prep - b.cook)
/** What our own recipes use for one person, in grams, when they weigh it. */
export function perPerson(food: Food) {
  const grams = dishesWith(food).flatMap((dish) => dish.ingredients.flatMap((line) => {
    const [, amount, unit, name = ''] = LINE.exec(line.toLowerCase()) ?? []
    return unit === 'g' && food.match.test(name) ? [Number(amount) / dish.servings] : []
  })).sort((a, b) => a - b)
  return grams.length > 1 ? Math.round(grams[Math.floor(grams.length / 2)]! / 5) * 5 : undefined
}
export const foodPath = (food: Food) => `/kitchen/${food.slug}`
const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/kitchen/*.webp', { eager: true })
export const foodPhoto = (food: { slug: string }) => photos[`../assets/kitchen/${food.slug}.webp`]!.default

// The picker shows more than the foods with a page: everything here is in at least one of our dinners, the most common first.
const more: Record<string, [name: string, match: RegExp]> = {
  garlic: ['garlic', /^garlic/],
  ginger: ['ginger', /ginger/],
  cauliflower: ['cauliflower', /cauliflower/],
  'brussels-sprouts': ['Brussels sprouts', /brussels sprouts/],
  'sweet-potato': ['sweet potatoes', /sweet potato/],
  'bok-choy': ['bok choy', /bok choy/],
  arugula: ['arugula', /arugula/],
  'bean-sprouts': ['bean sprouts', /bean sprouts/],
  apple: ['apples', /^apples?$/],
  parsley: ['parsley', /parsley/],
  mint: ['mint', /^mint/],
  dill: ['dill', /^dill/],
  rosemary: ['rosemary', /rosemary/],
  pineapple: ['pineapple', /pineapple/],
  salmon: ['salmon', /salmon/],
  shrimp: ['shrimp', /shrimp/],
  steak: ['steak', /steak/],
  'smoked-sausage': ['smoked sausage', /sausage/],
  mozzarella: ['mozzarella', /mozzarella/],
  parmesan: ['Parmesan', /parmesan/],
  feta: ['feta', /feta/],
  cream: ['cream', /^cream/],
  'sour-cream': ['sour cream', /sour cream/],
  milk: ['milk', /^milk/],
  butter: ['butter', /^butter/],
  tofu: ['tofu', /tofu/],
  pasta: ['pasta', /spaghetti|penne|macaroni|small pasta|lasagne sheets/],
  tortillas: ['tortillas', /tortilla/],
  noodles: ['noodles', /noodles|vermicelli/],
  'kidney-beans': ['kidney beans', /kidney beans/],
  corn: ['corn', /canned corn/],
  'canned-tuna': ['canned tuna', /canned tuna/],
  gnocchi: ['gnocchi', /gnocchi/],
  olives: ['olives', /olives$/],
  pesto: ['pesto', /pesto/],
  'peanut-butter': ['peanut butter', /peanut butter/],
  miso: ['miso', /miso/],
  polenta: ['polenta', /polenta/],
}
// Other names people type in the search box.
const alias: Record<string, string> = { cabbage: 'red cabbage white cabbage green cabbage', 'white-beans': 'cannellini beans', zucchini: 'courgette', cilantro: 'fresh coriander', 'bell-pepper': 'capsicum paprika', 'white-fish': 'cod fish', 'ground-beef': 'minced beef mince', cheddar: 'cheese', 'canned-tomatoes': 'passata tinned', 'green-beans': 'french beans', tomato: 'cherry tomatoes', onion: 'red onion', chickpeas: 'garbanzo beans', 'spring-onion': 'scallions green onions', 'bok-choy': 'pak choi', arugula: 'rocket', salmon: 'fish', shrimp: 'prawns', steak: 'beef', mozzarella: 'cheese', parmesan: 'cheese', feta: 'cheese', cream: 'whipping', pasta: 'macaroni noodles', tortillas: 'wraps', noodles: 'ramen', corn: 'sweetcorn maize', 'canned-tuna': 'fish', polenta: 'cornmeal' }
const groups = {
  'Vegetables': 'onion carrot tomato bell-pepper potato spinach mushrooms broccoli zucchini cucumber lettuce green-beans garlic ginger cauliflower kale leek brussels-sprouts sweet-potato spring-onion celery peas cabbage bok-choy arugula bean-sprouts',
  'Fruit and herbs': 'avocado lemon lime cilantro basil parsley apple mint rosemary dill pineapple',
  'Meat and fish': 'chicken-breast chicken-thighs ground-beef salmon shrimp white-fish steak smoked-sausage',
  'Eggs, dairy and tofu': 'egg yogurt cheddar mozzarella parmesan cream milk butter feta sour-cream tofu',
  'From the cupboard': 'rice pasta canned-tomatoes chickpeas black-beans tortillas coconut-milk lentils noodles white-beans kidney-beans corn canned-tuna olives gnocchi pesto peanut-butter miso polenta',
}
export interface Pick { slug: string; name: string; match: RegExp; find: string }
export const picker = Object.entries(groups).map(([name, slugs]) => ({ name, picks: slugs.split(' ').map((slug): Pick => {
  const food = foods.find((item) => item.slug === slug)
  const [label, match] = food ? [food.name, food.match] : more[slug]!
  return { slug, name: label, match, find: `${label} ${alias[slug] ?? ''}`.toLowerCase() }
}) }))
export const picks = picker.flatMap((group) => group.picks)
for (const pick of picks) if (!recipes.some((dish) => dish.meal !== 'breakfast' && uses(dish, pick))) throw new Error(`No dinner uses ${pick.name}`)
