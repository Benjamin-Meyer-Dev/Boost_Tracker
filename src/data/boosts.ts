import type { Boost, BoostKey } from '../types'

export const BOOSTS: Boost[] = [
  { key: 'insurance', label: 'Insurance Policy', counts: true },
  { key: 'shield', label: 'Shield', counts: true },
  { key: 'steal', label: 'Steal', counts: true },
  { key: 'allin', label: 'All In', counts: false },
]

export const COUNTED_BOOSTS = BOOSTS.filter((boost) => boost.counts)

/**
 * The board everyone sees: each manager, their handle and the boosts they've already used.
 * The page is read-only, so this is the only place the board changes. Update UPDATED below too.
 */
export const MANAGERS: Record<string, { handle: string; used: BoostKey[] }> = {
  Ben: { handle: '@Faxid', used: ['insurance'] },
  Brodie: { handle: '@BrodieS99', used: [] },
  Chetan: { handle: '@Chetan22', used: [] },
  Connor: { handle: '@bucsgonnasuck', used: [] },
  Dylan: { handle: '@Dwitt16', used: [] },
  Holden: { handle: '@holdenryder98', used: ['steal', 'allin'] },
  Ishan: { handle: '@ish26', used: ['steal'] },
  Liam: { handle: '@Limalugma', used: ['insurance', 'allin'] },
  Logan: { handle: '@Logie12', used: ['shield'] },
  Luke: { handle: '@breadman7', used: [] },
  Matt: { handle: '@Piitzy', used: ['steal', 'allin'] },
  Nathan: { handle: '@Natefisch98', used: [] },
  Troy: { handle: '@Troyholo', used: ['shield'] },
  Zach: { handle: '@Ernsnasty', used: [] },
}

/** When the board was last changed, shown as "Updated". Months count from 0, so this is Dec 22, 2026. */
export const UPDATED = new Date(2026, 11, 22, 12).toISOString()
