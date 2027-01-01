/** Where the app shows a week, to add it: seven names of recipes, "-" for a free day, then for how many people. */
export const weekPath = (week: string[], people: number, from = 'week-planner') => week.some(Boolean)
  ? `/shared/${week.map((key) => key || '-').join('.')}.${people}?from=${from}`
  : `/signup?from=${from}`
