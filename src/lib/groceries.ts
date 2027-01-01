import type { Recipe } from './site'

const LINE = /^([\d.]+)\s+(?:(g|kg|ml|l|tbsp|tsp|cloves?|bunch(?:es)?|stalks?|slices?|sprigs?|cans?|cm)\s+)?(.+)$/
const plural = (word: string) => word.replace(/^(clove|stalk|slice|sprig|can)s?$/, '$1s').replace(/^bunch(es)?$/, 'bunches')

/** What you can buy or measure: 5 grams, a whole egg or half an onion. */
function round(amount: number, unit: string, name: string) {
  if (/^(g|ml)$/.test(unit)) return Math.max(5, Math.round(amount / 5) * 5)
  const step = /^(cloves|stalks|slices|sprigs|cans)$/.test(unit) || /egg(?!plant)|bun|tortilla|fillet/.test(name) ? 1 : 2
  return Math.ceil(amount * step - 0.01) / step
}
/** 1200 g is 1.2 kg, and 1.5 is 1½. */
function write(amount: number, unit: string) {
  if (/^(g|ml)$/.test(unit) && amount >= 1000) return `${Math.round(amount / 10) / 100} ${unit === 'g' ? 'kg' : 'l'}`
  const one = amount <= 1 ? unit.replace(/^bunches$/, 'bunch').replace(/^(clove|stalk|slice|sprig|can)s$/, '$1') : unit
  return `${`${Math.round(amount * 100) / 100}`.replace(/^0\.5$/, '½').replace(/\.5$/, '½')} ${one}`.trim()
}

/** One shopping list for several recipes: the same ingredient in the same unit is added up. With `people`, the amounts are for that many. */
export function groceries(dishes: Pick<Recipe, 'ingredients' | 'servings'>[], people?: number) {
  const items = new Map<string, { amount: number | null; unit: string; name: string }>()
  for (const { line, servings } of dishes.flatMap((dish) => dish.ingredients.map((line) => ({ line, servings: dish.servings })))) {
    const [, written, rawUnit = '', name = line] = LINE.exec(line) ?? []
    const large = /^(kg|l)$/.test(rawUnit)
    const amount = written ? Number(written) * (large ? 1000 : 1) * (people ? people / servings : 1) : null
    const unit = large ? { kg: 'g', l: 'ml' }[rawUnit]! : plural(rawUnit)
    const key = `${name.toLowerCase().replace(/(?<=[^s])s$/, '')}|${unit}`
    const known = items.get(key)
    if (known && known.amount !== null && amount) known.amount += amount
    else if (!known) items.set(key, { amount, unit, name })
  }
  return [...items.values()].sort((a, b) => a.name.localeCompare(b.name)).map(({ amount, unit, name }) => ({ unit, name, amount: amount && people ? round(amount, unit, name.toLowerCase()) : amount })).map(({ amount, unit, name }) => ({
    name: amount && amount > 1 && !unit && !/s$|zucchini/.test(name) ? `${name}s` : name,
    amount: amount === null ? '' : write(amount, unit),
  }))
}
