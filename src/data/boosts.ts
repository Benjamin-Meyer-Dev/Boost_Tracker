import type { Boost, BoostKey } from '../types'

export const BOOSTS: Boost[] = [
  { key: 'insurance', label: 'Insurance Policy', counts: true },
  { key: 'shield', label: 'Shield', counts: true },
  { key: 'steal', label: 'Steal', counts: true },
  { key: 'allin', label: 'All In', counts: false },
]

export const COUNTED_BOOSTS = BOOSTS.filter((boost) => boost.counts)

/**
 * The board everyone sees: each manager and the boosts they've already used.
 * The page is read-only, so this is the only place the board changes. Update UPDATED below too.
 */
export const MANAGERS: Record<string, BoostKey[]> = {
  Ben: [],
  Brodie: [],
  Chetan: [],
  Connor: [],
  Dylan: [],
  Holden: ['steal', 'allin'],
  Ishan: [],
  Liam: ['allin'],
  Logan: ['shield'],
  Luke: [],
  Matt: ['allin'],
  Nathan: [],
  Troy: ['shield'],
  Zach: [],
}

/** When the board was last changed, shown as "Updated". Months count from 0, so this is Dec 16, 2026. */
export const UPDATED = new Date(2026, 11, 16, 12).toISOString()
