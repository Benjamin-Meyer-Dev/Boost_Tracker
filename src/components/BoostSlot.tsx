import type { Boost } from '../types'
import { BoostIcon } from './Icons'

interface BoostSlotProps {
  boost: Boost
  managerName: string
  used: boolean
}

/** One coin plus its Ready / Used / Unused label. */
export function BoostSlot({ boost, managerName, used }: BoostSlotProps) {
  const word = used ? 'Used' : boost.counts ? 'Ready' : 'Unused'
  const label = `${managerName}, ${boost.label}: ${used ? 'used' : 'ready'}${boost.counts ? '' : ' (no use in playoffs)'}`

  return (
    <div className={used ? 'slot used' : 'slot'} role="img" aria-label={label}>
      <span className="coin">
        <BoostIcon boost={boost.key} />
      </span>
      <span className="state">{word}</span>
    </div>
  )
}
