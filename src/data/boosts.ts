import type { Boost, BoostKey } from '../types'

export const BOOSTS: Boost[] = [
  { key: 'insurance', label: 'Insurance Policy', counts: true },
  { key: 'shield', label: 'Shield', counts: true },
  { key: 'steal', label: 'Steal', counts: true },
  { key: 'allin', label: 'All In', counts: false },
]

export const COUNTED_BOOSTS = BOOSTS.filter((boost) => boost.counts)

/**
 * The board a fresh browser starts with: each manager and the boosts they've already used.
 * Once someone edits the board, their copy is saved in the browser and this is ignored.
 */
export const STARTING_MANAGERS: Record<string, BoostKey[]> = {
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

/** Dec 16, 2026, local time. */
export const STARTING_UPDATED = new Date(2026, 11, 16, 12).toISOString()
