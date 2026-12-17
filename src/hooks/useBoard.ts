import { useEffect, useReducer, useRef } from 'react'
import { addManager, removeManager, startingBoard, toggleBoost } from '../lib/board'
import { HISTORY_LIMIT, loadSaved, save, type SavedBoard } from '../lib/storage'
import type { BoostKey } from '../types'

type Action =
  | { type: 'toggle'; name: string; key: BoostKey; at: string }
  | { type: 'add'; name: string; at: string }
  | { type: 'remove'; name: string; at: string }
  | { type: 'undo' }

function commit(state: SavedBoard, board: SavedBoard['board']): SavedBoard {
  return { board, history: [...state.history, state.board].slice(-HISTORY_LIMIT) }
}

function reducer(state: SavedBoard, action: Action): SavedBoard {
  switch (action.type) {
    case 'toggle':
      return commit(state, toggleBoost(state.board, action.name, action.key, action.at))
    case 'add': {
      const result = addManager(state.board, action.name, action.at)
      return result.ok ? commit(state, result.board) : state
    }
    case 'remove':
      if (!state.board.managers.some((m) => m.name === action.name)) return state
      return commit(state, removeManager(state.board, action.name, action.at))
    case 'undo': {
      const previous = state.history[state.history.length - 1]
      return previous ? { board: previous, history: state.history.slice(0, -1) } : state
    }
  }
}

function init(): SavedBoard {
  return loadSaved() ?? { board: startingBoard(), history: [] }
}

const now = () => new Date().toISOString()

/** The board, its undo history, and the actions that change it. Saves to the browser on every change. */
export function useBoard() {
  const [state, dispatch] = useReducer(reducer, undefined, init)

  // Save only after a real change, so an untouched browser keeps following src/data/boosts.ts.
  const initial = useRef(state)
  useEffect(() => {
    if (state !== initial.current) save(state)
  }, [state])

  return {
    board: state.board,
    canUndo: state.history.length > 0,
    toggle: (name: string, key: BoostKey) => dispatch({ type: 'toggle', name, key, at: now() }),
    /** Validates against the current board first so the caller can show why a name was refused. */
    add: (name: string) => {
      const result = addManager(state.board, name, now())
      if (result.ok) dispatch({ type: 'add', name, at: now() })
      return result
    },
    remove: (name: string) => dispatch({ type: 'remove', name, at: now() }),
    undo: () => dispatch({ type: 'undo' }),
  }
}
