// Tall pictures for Pinterest, one for each meal plan and dinner. Made while the site builds, from the same photos.
// Pinterest reads the two feeds in src/pages/pins and publishes new ones by itself.
import sharp, { type OverlayOptions } from 'sharp'
import { collections, planPath, plans } from '../content/plans'
import { minutes, recipe, recipes, SITE } from './site'

const W = 1000, H = 1500, GAP = 10
const FONT = 'src/assets/fonts/pin.ttf'
export interface Pin { name: string; title: string; text: string; path: string; small: string; dishes: string[] }

export const planPins: Pin[] = plans.map((plan) => ({
  name: plan.slug, title: plan.title, path: planPath(plan), dishes: plan.days, small: 'Five recipes and one grocery list, free',
  text: `${plan.line} A free ${collections.find((item) => item.slug === plan.collection)!.adjective} meal plan with five dinners, recipes and one grocery list.`,
}))
export const dishPins: Pin[] = recipes.map((dish) => ({
  name: dish.key, title: dish.title, path: `/recipes/${dish.key}`, dishes: [dish.key], small: `${minutes(dish)} minutes, ${dish.nutrition.protein} g protein`,
  text: `${dish.description} Ready in ${minutes(dish)} minutes, with ${dish.nutrition.calories} calories and ${dish.nutrition.protein} grams of protein a portion.`,
}))
export const pins = [...planPins, ...dishPins]

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const words = (text: string, size: number, color: string, width = W - 140) => sharp({ text: { text: `<span foreground="${color}">${escape(text)}</span>`, font: `FF Pin ${size}`, fontfile: FONT, width, align: 'centre', rgba: true } }).png().toBuffer({ resolveWithObject: true })
/** The narrowest title that needs no extra line, so no word stands alone on the last one. */
async function balanced(text: string) {
  let best = await words(text, 62, '#ffffff')
  for (let width = best.info.width - 40; width > 380; width -= 40) {
    const next = await words(text, 62, '#ffffff', width)
    if (next.info.height > best.info.height + 20 || next.info.width > width) break
    best = next
  }
  return best
}
const cut = (key: string, width: number, height: number) => sharp(`src/assets/food/${recipe(key).key}.webp`).resize(width, height, { fit: 'cover' }).toBuffer()

export async function draw(pin: Pin) {
  const top = 400
  const [title, small, brand] = await Promise.all([balanced(pin.title), words(pin.small, 30, '#cfe6dc'), words('foodandfamily.app', 28, '#ffffff')])
  const half = (W - GAP) / 2, big = 560, row = (H - top - big - GAP * 2) / 2
  const boxes = pin.dishes.length === 1 ? [[0, top, W, H - top]] : [[0, top, W, big], ...[0, 1, 2, 3].map((n) => [n % 2 ? half + GAP : 0, top + big + GAP + Math.floor(n / 2) * (row + GAP), half, row])]
  const photos: OverlayOptions[] = await Promise.all(boxes.map(async ([left, y, width, height], index) => ({ input: await cut(pin.dishes[index]!, Math.round(width!), Math.round(height!)), left: Math.round(left!), top: Math.round(y!) })))
  const block = title.info.height + 26 + small.info.height
  const start = Math.round((top - block) / 2)
  const pill = await sharp(Buffer.from(`<svg width="${brand.info.width + 60}" height="66"><rect width="100%" height="100%" rx="33" fill="#2f6153"/></svg>`)).png().toBuffer()
  return sharp({ create: { width: W, height: H, channels: 3, background: '#2f6153' } }).composite([
    ...photos,
    { input: title.data, left: Math.round((W - title.info.width) / 2), top: start },
    { input: small.data, left: Math.round((W - small.info.width) / 2), top: start + title.info.height + 26 },
    { input: pill, left: Math.round((W - brand.info.width) / 2) - 30, top: H - 100 },
    { input: brand.data, left: Math.round((W - brand.info.width) / 2), top: H - 100 + Math.round((66 - brand.info.height) / 2) },
  ]).jpeg({ quality: 82, mozjpeg: true }).toBuffer()
}

export const feed = (name: string, items: Pin[]) => new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Food &amp; Family: ${name}</title><link>${SITE}</link><description>${name}</description><language>en</language>${items.map((pin) => `<item><title>${escape(pin.title)}</title><link>${SITE + pin.path}</link><guid>${SITE + pin.path}</guid><description>${escape(pin.text)}</description><enclosure url="${SITE}/pins/${pin.name}.jpg" type="image/jpeg" length="0"/></item>`).join('')}</channel></rss>`)
