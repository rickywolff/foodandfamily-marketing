import type { Recipe } from './site'

const LINE = /^([\d.]+)\s+(?:(g|kg|ml|l|tbsp|tsp|cloves?|bunch(?:es)?|stalks?|slices?|cans?|cm)\s+)?(.+)$/
const plural = (word: string) => word.replace(/^(clove|stalk|slice|can)s?$/, '$1s').replace(/^bunch(es)?$/, 'bunches')

/** One shopping list for several recipes: the same ingredient in the same unit is added up. */
export function groceries(dishes: Recipe[]) {
  const items = new Map<string, { amount: number | null; unit: string; name: string }>()
  for (const line of dishes.flatMap((dish) => dish.ingredients)) {
    const [, amount, rawUnit = '', name = line] = LINE.exec(line) ?? []
    const unit = plural(rawUnit)
    const key = `${name.toLowerCase().replace(/(?<=[^s])s$/, '')}|${unit}`
    const known = items.get(key)
    if (known && known.amount !== null && amount) known.amount += Number(amount)
    else if (!known) items.set(key, { amount: amount ? Number(amount) : null, unit, name })
  }
  return [...items.values()].sort((a, b) => a.name.localeCompare(b.name)).map(({ amount, unit, name }) => ({
    name: amount && amount > 1 && !unit && !/s$|zucchini/.test(name) ? `${name}s` : name,
    amount: amount === null ? '' : `${Math.round(amount * 100) / 100} ${amount === 1 ? unit.replace(/^bunches$/, 'bunch').replace(/^(clove|stalk|slice|can)s$/, '$1') : unit}`.trim(),
  }))
}
