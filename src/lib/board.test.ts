import { describe, expect, it } from 'vitest'
import { MANAGERS } from '../data/boosts'
import type { Board } from '../types'
import { boardStats, boostsLeft, buildBoard, makeManager } from './board'

// Tests use their own boards rather than the live data, so updating src/data/boosts.ts never breaks them.
const BOARD: Board = {
  managers: [makeManager('Ben'), makeManager('Holden', ['steal', 'allin']), makeManager('Logan', ['shield'])],
  updated: '2026-12-16T12:00:00.000Z',
}

describe('buildBoard', () => {
  it('lists every manager in the data file, alphabetically', () => {
    const names = buildBoard().managers.map((m) => m.name)
    expect(names).toHaveLength(Object.keys(MANAGERS).length)
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' })))
  })
})

describe('boardStats', () => {
  it('counts boosts in play, ignoring All In', () => {
    const stats = boardStats(BOARD)
    expect(stats.total).toBe(7)
    expect(stats.max).toBe(9)
    expect(stats.left).toEqual({ insurance: 3, shield: 2, steal: 2, allin: 2 })
    expect(stats.used).toEqual({ insurance: 0, shield: 1, steal: 1, allin: 1 })
  })

  it('handles an empty board', () => {
    expect(boardStats({ managers: [], updated: BOARD.updated }).total).toBe(0)
  })
})

describe('boostsLeft', () => {
  it('counts ready boosts, ignoring All In', () => {
    expect(boostsLeft(makeManager('Ben'))).toBe(3)
    expect(boostsLeft(makeManager('Holden', ['steal', 'allin']))).toBe(2)
    expect(boostsLeft(makeManager('Liam', ['allin']))).toBe(3)
  })
})
