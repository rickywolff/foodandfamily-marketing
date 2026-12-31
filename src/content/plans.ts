// Our public meal plans. Each belongs to one collection and has five dinners.
export interface Collection { slug: string; name: string; title: string; intro: string }
export interface Plan { slug: string; collection: string; title: string; line: string; why: string[]; days: string[] }

export const collections: Collection[] = [
  { slug: 'family', name: 'Family dinners', title: 'Family meal plans', intro: 'Five dinners a week that children eat too, with one list of groceries. Every dish is a normal family meal, so nobody cooks twice.' },
  { slug: 'high-protein', name: 'High protein', title: 'High-protein meal plans', intro: 'Dinners with at least 35 grams of protein a portion, from normal ingredients. Calories and protein are there for every meal.' },
  { slug: 'vegetarian', name: 'Vegetarian', title: 'Vegetarian meal plans', intro: 'Weeks without meat or fish that still fill everyone up, with beans, eggs, cheese and tofu.' },
]

export const plans: Plan[] = [
  {
    slug: 'quick-family-week', collection: 'family', title: 'The 30-minute family week',
    line: 'Tacos, pasta and burgers, all on the table within half an hour.',
    why: ['Every dinner takes 30 minutes or less, from the first onion to the table.', 'All five suit children, and the tacos and burgers let everyone build their own.', 'Two evenings stay free for leftovers, grandparents or takeaway.'],
    days: ['chicken-tacos', 'pesto-penne-broccoli', 'egg-fried-rice', 'smash-burgers', 'gnocchi-tomato-mozzarella'],
  },
  {
    slug: 'kids-favourites-week', collection: 'family', title: 'The week kids ask for again',
    line: 'Pizza, pancakes and spaghetti, cooked at home from scratch.',
    why: ['Familiar flavours first, with teriyaki and sweet and sour chicken for something new.', 'Pizza lands on Friday, because the dough needs time to rise.', 'Three of the five dinners have no meat.'],
    days: ['spaghetti-pomodoro', 'teriyaki-chicken-bowl', 'apple-pannenkoeken', 'sweet-sour-chicken', 'pizza-margherita'],
  },
  {
    slug: 'comfort-week', collection: 'family', title: 'The cosy week',
    line: 'Lasagne, roast chicken and stamppot for dark evenings.',
    why: ['Warm, filling dinners that suit children and adults.', 'Lasagne serves six, so there may be lunch left for the next day.', 'The oven does most of the work on two of the five evenings.'],
    days: ['lemon-rosemary-chicken', 'kale-stamppot', 'chicken-stroganoff', 'butter-chicken', 'lasagne'],
  },
  {
    slug: 'quick-high-protein-week', collection: 'high-protein', title: 'High protein, half an hour',
    line: 'At least 35 grams of protein a portion, without a single shake.',
    why: ['Each portion has 35 to 45 grams of protein.', 'Nothing takes longer than 30 minutes, so it fits after training.', 'Fish, shrimp, beef and chicken take turns, so the week never tastes the same.'],
    days: ['beef-broccoli', 'tuna-white-bean-salad', 'chicken-fajitas', 'coconut-shrimp-curry', 'fish-tacos'],
  },
  {
    slug: 'high-protein-family-week', collection: 'high-protein', title: 'High protein for the whole family',
    line: 'Burgers, bolognese and enchiladas with 40 grams or more a portion.',
    why: ['Each portion has 40 to 45 grams of protein.', 'All five suit children, so nobody has to cook a separate meal.', 'Every dinner is ready within 45 minutes.'],
    days: ['teriyaki-chicken-bowl', 'spaghetti-bolognese', 'vietnamese-caramel-chicken', 'chicken-enchiladas', 'smash-burgers'],
  },
  {
    slug: 'cook-once-week', collection: 'high-protein', title: 'Cook once, eat twice',
    line: 'Stews, curries and bowls to make double and take to work.',
    why: ['Each portion has 39 to 48 grams of protein, tonight and at lunch.', 'These are dishes to cook in a bigger pan and warm up the next day.', 'Make double and five dinners also cover five lunches.'],
    days: ['chicken-tortilla-soup', 'keema-matar', 'beef-burrito-bowl', 'tandoori-chicken', 'chicken-cacciatore'],
  },
  {
    slug: 'quick-vegetarian-week', collection: 'vegetarian', title: 'Five nights without meat',
    line: 'Curry, noodles and quesadillas that nobody calls a side dish.',
    why: ['Every dinner has 20 grams of protein or more, from beans, eggs, cheese and tofu.', 'All five are ready within 30 minutes.', 'Chickpeas, beans and noodles come from the cupboard, so there is less to buy fresh.'],
    days: ['chana-masala', 'bean-quesadillas', 'zucchini-frittata', 'palak-paneer', 'sesame-tofu-noodles'],
  },
  {
    slug: 'vegetarian-kids-week', collection: 'vegetarian', title: 'Vegetarian, and the kids agree',
    line: 'Fried rice, quesadillas and pancakes without a debate at the table.',
    why: ['All five suit children and have no meat or fish.', 'Every dinner takes 35 minutes or less.', 'Five different bases, from pasta to rice, so nothing feels repeated.'],
    days: ['egg-fried-rice', 'spaghetti-pomodoro', 'bean-quesadillas', 'gnocchi-tomato-mozzarella', 'apple-pannenkoeken'],
  },
  {
    slug: 'vegetarian-comfort-week', collection: 'vegetarian', title: 'Warm bowls, no meat',
    line: 'Chili, risotto and dal for when it is cold outside.',
    why: ['Big pans of food that need little more than a spoon.', 'Every dinner is ready within 45 minutes.', 'Beans and lentils do the filling, and most of them keep for months.'],
    days: ['black-bean-chili', 'mushroom-risotto', 'red-lentil-dal', 'minestrone', 'peanut-sweet-potato-curry'],
  },
]
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const planPath = (plan: Plan) => `/meal-plans/${plan.collection}/${plan.slug}`
