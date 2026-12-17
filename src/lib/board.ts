import { BOOSTS, COUNTED_BOOSTS, STARTING_MANAGERS, STARTING_UPDATED } from '../data/boosts'
import type { Board, BoostKey, Manager, UsedBoosts } from '../types'

export const MAX_NAME_LENGTH = 24

export function makeManager(name: string, usedKeys: BoostKey[] = []): Manager {
  const used = Object.fromEntries(BOOSTS.map((b) => [b.key, usedKeys.includes(b.key)])) as UsedBoosts
  return { name, used }
}

function byName(a: Manager, b: Manager) {
  return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
}

export function sortManagers(managers: Manager[]): Manager[] {
  return [...managers].sort(byName)
}

export function startingBoard(): Board {
  const managers = Object.entries(STARTING_MANAGERS).map(([name, used]) => makeManager(name, used))
  return { managers: sortManagers(managers), updated: STARTING_UPDATED }
}

/** Collapses spaces, trims and caps the length of a typed name. */
export function cleanName(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LENGTH)
}

function sameName(a: string, b: string) {
  return a.toLowerCase() === b.toLowerCase()
}

export function toggleBoost(board: Board, name: string, key: BoostKey, at: string): Board {
  return {
    updated: at,
    managers: board.managers.map((m) =>
      m.name === name ? { ...m, used: { ...m.used, [key]: !m.used[key] } } : m,
    ),
  }
}

export type AddResult =
  | { ok: true; name: string; board: Board }
  | { ok: false; error: string }

export function addManager(board: Board, rawName: string, at: string): AddResult {
  const name = cleanName(rawName)
  if (!name) return { ok: false, error: 'Type a name to add a manager.' }
  if (board.managers.some((m) => sameName(m.name, name))) {
    return { ok: false, error: `${name} is already on the board.` }
  }
  return {
    ok: true,
    name,
    board: { updated: at, managers: sortManagers([...board.managers, makeManager(name)]) },
  }
}

export function removeManager(board: Board, name: string, at: string): Board {
  return { updated: at, managers: board.managers.filter((m) => m.name !== name) }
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

/** Checks data read back from storage and returns a clean board, or null if it isn't one. */
export function parseBoard(value: unknown): Board | null {
  if (!value || typeof value !== 'object') return null
  const { managers, updated } = value as { managers?: unknown; updated?: unknown }
  if (!Array.isArray(managers)) return null

  const seen = new Set<string>()
  const clean: Manager[] = []
  for (const m of managers) {
    if (!m || typeof m !== 'object') continue
    const { name, used } = m as { name?: unknown; used?: unknown }
    if (typeof name !== 'string') continue
    const tidy = cleanName(name)
    if (!tidy || seen.has(tidy.toLowerCase())) continue
    seen.add(tidy.toLowerCase())
    const usedMap = (used && typeof used === 'object' ? used : {}) as Partial<Record<BoostKey, unknown>>
    clean.push(makeManager(tidy, BOOSTS.filter((b) => usedMap[b.key] === true).map((b) => b.key)))
  }

  const time = typeof updated === 'string' ? Date.parse(updated) : NaN
  return {
    managers: sortManagers(clean),
    updated: Number.isNaN(time) ? STARTING_UPDATED : new Date(time).toISOString(),
  }
}
