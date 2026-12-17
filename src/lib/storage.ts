import type { Board } from '../types'
import { parseBoard } from './board'

const STORAGE_KEY = 'boost-tracker:v1'
export const HISTORY_LIMIT = 50

export interface SavedBoard {
  board: Board
  /** Earlier versions of the board, oldest first, for undo. */
  history: Board[]
}

/** Reads the saved board. Returns null when there's nothing saved or storage isn't available. */
export function loadSaved(): SavedBoard | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as { board?: unknown; history?: unknown }
    const board = parseBoard(data.board)
    if (!board) return null
    const history = Array.isArray(data.history)
      ? data.history.map(parseBoard).filter((b): b is Board => b !== null)
      : []
    return { board, history: history.slice(-HISTORY_LIMIT) }
  } catch {
    return null
  }
}

export function save(saved: SavedBoard): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  } catch {
    // Private browsing or full storage: the board still works, it just won't survive a reload.
  }
}
