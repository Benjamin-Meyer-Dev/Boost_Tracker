import { describe, expect, it } from 'vitest'
import {
  addManager,
  boardStats,
  boostsLeft,
  cleanName,
  makeManager,
  parseBoard,
  removeManager,
  startingBoard,
  toggleBoost,
} from './board'

const AT = '2026-12-20T18:00:00.000Z'

describe('startingBoard', () => {
  it('lists the 14 managers alphabetically', () => {
    const names = startingBoard().managers.map((m) => m.name)
    expect(names).toHaveLength(14)
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)))
  })

  it('has 39 boosts in play, ignoring All In', () => {
    const stats = boardStats(startingBoard())
    expect(stats.total).toBe(39)
    expect(stats.max).toBe(42)
    expect(stats.left).toMatchObject({ insurance: 14, shield: 12, steal: 13 })
    expect(stats.used.allin).toBe(3)
  })
})

describe('toggleBoost', () => {
  it('marks a boost used, then ready again, and stamps the time', () => {
    const used = toggleBoost(startingBoard(), 'Ben', 'shield', AT)
    expect(used.managers.find((m) => m.name === 'Ben')?.used.shield).toBe(true)
    expect(used.updated).toBe(AT)
    expect(boardStats(used).total).toBe(38)

    const back = toggleBoost(used, 'Ben', 'shield', AT)
    expect(boardStats(back).total).toBe(39)
  })

  it('does not change the total when All In is toggled', () => {
    const board = toggleBoost(startingBoard(), 'Ben', 'allin', AT)
    expect(boardStats(board).total).toBe(39)
  })
})

describe('addManager', () => {
  it('adds a tidied name in alphabetical order with every boost ready', () => {
    const result = addManager(startingBoard(), '  Aaron   Smith ', AT)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.name).toBe('Aaron Smith')
    expect(result.board.managers[0].name).toBe('Aaron Smith')
    expect(boostsLeft(result.board.managers[0])).toBe(3)
  })

  it('refuses blanks and duplicates, ignoring case', () => {
    expect(addManager(startingBoard(), '   ', AT).ok).toBe(false)
    const dupe = addManager(startingBoard(), 'holden', AT)
    expect(dupe).toEqual({ ok: false, error: 'holden is already on the board.' })
  })
})

describe('removeManager', () => {
  it('takes the manager and their boosts off the board', () => {
    const board = removeManager(startingBoard(), 'Logan', AT)
    expect(board.managers).toHaveLength(13)
    expect(boardStats(board).total).toBe(37)
  })
})

describe('cleanName', () => {
  it('caps names at 24 characters', () => {
    expect(cleanName('x'.repeat(40))).toHaveLength(24)
  })
})

describe('parseBoard', () => {
  it('rejects data that is not a board', () => {
    expect(parseBoard(null)).toBeNull()
    expect(parseBoard({ managers: 'nope' })).toBeNull()
  })

  it('drops bad rows and duplicate names, and fills in missing boosts', () => {
    const board = parseBoard({
      managers: [{ name: 'Zach', used: { steal: true } }, { name: 'zach' }, { name: 42 }, { name: 'Ben' }],
      updated: 'not a date',
    })
    expect(board?.managers).toEqual([makeManager('Ben'), makeManager('Zach', ['steal'])])
    expect(board?.updated).toBe(startingBoard().updated)
  })
})
