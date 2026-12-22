export type BoostKey = 'insurance' | 'shield' | 'steal' | 'allin'

export interface Boost {
  key: BoostKey
  label: string
  /** Counted toward "still in play". All In isn't, because it can't be played in the playoffs. */
  counts: boolean
}

export type UsedBoosts = Record<BoostKey, boolean>

export interface Manager {
  name: string
  handle: string
  used: UsedBoosts
}

export interface Board {
  managers: Manager[]
  /** ISO timestamp of the last change to the board. */
  updated: string
}
