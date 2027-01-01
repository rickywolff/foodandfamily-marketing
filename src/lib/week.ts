/** Where the app shows a week from the planner, to add it: seven names of recipes, "-" for a free day, then for how many people. */
export const weekPath = (week: string[], people: number) => week.some(Boolean)
  ? `/shared/${week.map((key) => key || '-').join('.')}.${people}?from=week-planner`
  : '/signup?from=week-planner'
