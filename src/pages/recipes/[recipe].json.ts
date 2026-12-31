// The recipe as data. The app reads this when someone adds a recipe from our website, so keep the names of the fields.
import type { APIRoute } from 'astro'
import { recipes, type Recipe } from '../../lib/site'

export const getStaticPaths = () => recipes.map((dish) => ({ params: { recipe: dish.key }, props: { dish } }))
export const GET: APIRoute<{ dish: Recipe }> = ({ props: { dish } }) => {
  const { key, title, description, cuisine, meal, prep, cook, servings, nutrition, ingredients, steps, hides, diets } = dish
  return Response.json({ key, title, description, cuisine, meal, prep, cook, servings, nutrition, ingredients, steps, hides, diets })
}
