import type { ImageMetadata } from 'astro'
import recipesJson from '../content/recipes.json'
import { weekPath } from './week'

export const APP = 'https://app.foodandfamily.app'
export const SITE = 'https://www.foodandfamily.app'
/** The Google Analytics measurement ID (G-…). Empty means: no Google, no cookies, no question, and the privacy page says so. */
export const ANALYTICS: string = import.meta.env.PUBLIC_ANALYTICS ?? 'G-TD50H5FZRW'
/** Where every "Start free" button goes, with the page it was on. */
export const start = (from: string) => `${APP}/signup?from=${from}`

export type Recipe = (typeof recipesJson)[number]
export const recipes: Recipe[] = recipesJson
export const recipe = (key: string): Recipe => {
  const found = recipes.find((item) => item.key === key)
  if (!found) throw new Error(`No recipe called ${key}`)
  return found
}
/** Where people add a recipe to their own app. The app reads it from our /recipes/<key>.json. */
export const addRecipe = (item: Recipe) => `${APP}/shared/recipe/${item.key}?from=${item.key}`
/** Where people add a week to their own plan. */
export const addWeek = (week: string[], people: number, from?: string) => APP + weekPath(week, people, from)
export const minutes = (item: Recipe) => item.prep + item.cook

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/food/*.webp', { eager: true })
export const photo = (key: string): ImageMetadata => {
  const found = photos[`../assets/food/${key}.webp`]
  if (!found) throw new Error(`No photo called ${key}`)
  return found.default
}
