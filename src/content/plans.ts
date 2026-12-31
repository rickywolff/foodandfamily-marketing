// Our public meal plans. Each belongs to one collection and has five dinners.
export interface Collection { slug: string; name: string; title: string; adjective: string; intro: string }
export interface Plan { slug: string; collection: string; title: string; line: string; why: string[]; days: string[] }

export const collections: Collection[] = [
  { slug: 'family', name: 'Family dinners', title: 'Family meal plans', adjective: 'family', intro: 'Five dinners a week for adults and children, with recipes and one grocery list. Everyone eats the same meal.' },
  { slug: 'high-protein', name: 'High protein', title: 'High-protein meal plans', adjective: 'high-protein', intro: 'Five dinners a week with at least 35 grams of protein a portion. You see the calories and protein for every dinner.' },
  { slug: 'vegetarian', name: 'Vegetarian', title: 'Vegetarian meal plans', adjective: 'vegetarian', intro: 'Five filling dinners a week without meat or fish, with beans, eggs, cheese and tofu.' },
]

export const plans: Plan[] = [
  {
    slug: 'quick-family-week', collection: 'family', title: 'Family dinners in 30 minutes',
    line: 'Tacos, pasta and burgers, all on the table within half an hour.',
    why: ['Every dinner takes 30 minutes or less, from the first onion to the table.', 'All five suit children, and the tacos and burgers let everyone build their own.', 'Two evenings stay free for leftovers, grandparents or takeaway.'],
    days: ['chicken-tacos', 'pesto-penne-broccoli', 'egg-fried-rice', 'smash-burgers', 'gnocchi-tomato-mozzarella'],
  },
  {
    slug: 'kids-favourites-week', collection: 'family', title: 'Pizza, pancakes and pasta for kids',
    line: 'Five dinners that children often like, cooked from scratch.',
    why: ['Most dishes are familiar, and teriyaki and sweet and sour chicken are something new.', 'Pizza lands on Friday, because the dough needs time to rise.', 'Three of the five dinners have no meat.'],
    days: ['spaghetti-pomodoro', 'teriyaki-chicken-bowl', 'apple-pannenkoeken', 'sweet-sour-chicken', 'pizza-margherita'],
  },
  {
    slug: 'comfort-week', collection: 'family', title: 'Comfort food for cold evenings',
    line: 'Lasagne, roast chicken and Dutch mashed potatoes with kale.',
    why: ['Warm, filling dinners that suit children and adults.', 'Lasagne serves six, so there may be lunch left for the next day.', 'The oven does most of the work on two of the five evenings.'],
    days: ['lemon-rosemary-chicken', 'kale-stamppot', 'chicken-stroganoff', 'butter-chicken', 'lasagne'],
  },
  {
    slug: 'quick-high-protein-week', collection: 'high-protein', title: 'High protein in 30 minutes',
    line: 'Fajitas, fish tacos and curry with at least 35 grams of protein a portion.',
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
    slug: 'cook-once-week', collection: 'high-protein', title: 'High protein with leftovers for lunch',
    line: 'Stews, curries and bowls to make double and take to work.',
    why: ['Each portion has 39 to 48 grams of protein, tonight and at lunch.', 'These are dishes to cook in a bigger pan and warm up the next day.', 'Make double and five dinners also cover five lunches.'],
    days: ['chicken-tortilla-soup', 'keema-matar', 'beef-burrito-bowl', 'tandoori-chicken', 'chicken-cacciatore'],
  },
  {
    slug: 'quick-vegetarian-week', collection: 'vegetarian', title: 'Vegetarian dinners in 30 minutes',
    line: 'Curry, noodles and quesadillas with at least 20 grams of protein a portion.',
    why: ['Every dinner has 20 grams of protein or more, from beans, eggs, cheese and tofu.', 'All five are ready within 30 minutes.', 'Chickpeas, beans and noodles come from the cupboard, so there is less to buy fresh.'],
    days: ['chana-masala', 'bean-quesadillas', 'zucchini-frittata', 'palak-paneer', 'sesame-tofu-noodles'],
  },
  {
    slug: 'vegetarian-kids-week', collection: 'vegetarian', title: 'Vegetarian dinners for kids',
    line: 'Fried rice, quesadillas and pancakes, ready in 35 minutes or less.',
    why: ['All five suit children and have no meat or fish.', 'Every dinner takes 35 minutes or less.', 'Five different bases, from pasta to rice, so nothing feels repeated.'],
    days: ['egg-fried-rice', 'spaghetti-pomodoro', 'bean-quesadillas', 'gnocchi-tomato-mozzarella', 'apple-pannenkoeken'],
  },
  {
    slug: 'vegetarian-comfort-week', collection: 'vegetarian', title: 'Vegetarian comfort food',
    line: 'Chili, risotto and lentil curry for cold evenings.',
    why: ['Five warm, filling dinners from one pan each.', 'Every dinner is ready within 45 minutes.', 'Beans and lentils make it filling, and dried or canned they keep for months.'],
    days: ['black-bean-chili', 'mushroom-risotto', 'red-lentil-dal', 'minestrone', 'peanut-sweet-potato-curry'],
  },
]
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const planPath = (plan: Plan) => `/meal-plans/${plan.collection}/${plan.slug}`
