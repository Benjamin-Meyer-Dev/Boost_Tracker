import { BOOSTS, COUNTED_BOOSTS, MANAGERS, UPDATED } from '../data/boosts'
import type { Board, BoostKey, Manager, UsedBoosts } from '../types'

export function makeManager(name: string, usedKeys: BoostKey[] = [], handle = ''): Manager {
  const used = Object.fromEntries(BOOSTS.map((b) => [b.key, usedKeys.includes(b.key)])) as UsedBoosts
  return { name, handle, used }
}

function byName(a: Manager, b: Manager) {
  return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
}

/** The board from src/data/boosts.ts, with managers in alphabetical order. */
export function buildBoard(): Board {
  const managers = Object.entries(MANAGERS).map(([name, { handle, used }]) => makeManager(name, used, handle))
  return { managers: managers.sort(byName), updated: UPDATED }
}

/** Counted boosts (everything but All In) a manager still has. */
export function boostsLeft(manager: Manager): number {
  return COUNTED_BOOSTS.filter((b) => !manager.used[b.key]).length
}

export interface BoardStats {
  /** Counted boosts still in play across the whole league. */
  total: number
  /** Most counted boosts possible with this many managers. */
  max: number
  left: Record<BoostKey, number>
  used: Record<BoostKey, number>
}

export function boardStats(board: Board): BoardStats {
  const left = {} as Record<BoostKey, number>
  const used = {} as Record<BoostKey, number>
  for (const b of BOOSTS) {
    used[b.key] = board.managers.filter((m) => m.used[b.key]).length
    left[b.key] = board.managers.length - used[b.key]
  }
  const total = COUNTED_BOOSTS.reduce((sum, b) => sum + left[b.key], 0)
  return { total, max: board.managers.length * COUNTED_BOOSTS.length, left, used }
}
