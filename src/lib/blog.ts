import { getCollection, type CollectionEntry } from 'astro:content'

export type Article = CollectionEntry<'blog'>
/** Newest first. */
export const articles = (await getCollection('blog')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id))
export const hubs: Record<Article['data']['hub'], string> = {
  'meal-plans': 'Meal plans', kitchen: 'Kitchen guide', 'chatgpt-and-claude': 'ChatGPT & Claude', families: 'Families', 'meal-prep': 'Meal prep',
}
export const articlePath = (article: Article) => `/blog/${article.id}`
export const day = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
/** At 220 words a minute. */
export const readingTime = (article: Article) => Math.max(1, Math.round((article.body ?? '').split(/\s+/).length / 220))
