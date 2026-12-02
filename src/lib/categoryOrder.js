import { byCategoryEntries } from './splits.js'

// Categories with the most used first, so pickers open on the ones that matter.
// Each part of a split counts. Ties, including every unused category, keep their usual order.
export function byUse (categories, transactions) {
  const uses = new Map()
  for (const t of byCategoryEntries(transactions)) uses.set(t.category, (uses.get(t.category) || 0) + 1)
  return categories
    .map((entry, index) => ({ entry, index, count: uses.get(entry[0]) || 0 }))
    .sort((a, b) => b.count - a.count || a.index - b.index)
    .map(item => item.entry)
}
