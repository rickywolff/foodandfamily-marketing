import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// An article is one file in src/content/blog. Its links to recipes, foods and plans make the links back by themselves.
const blog = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** The name in search results, when the title is too long or too playful for it. */
    seo: z.string().max(60),
    description: z.string().max(160),
    /** The answer in a few sentences, at the top of the article. */
    answer: z.string().max(400),
    /** What people ask next, answered at the end. */
    questions: z.array(z.object({ q: z.string(), a: z.string() })).min(2),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    hub: z.enum(['meal-plans', 'kitchen', 'chatgpt-and-claude', 'families', 'meal-prep']),
    photo: z.string(),
    dishes: z.array(z.string()).min(1),
    foods: z.array(z.string()).default([]),
    plans: z.array(z.string()).min(1),
  }),
})
export const collections = { blog }
