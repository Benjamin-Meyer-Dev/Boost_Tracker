import type { Boost } from '../types'
import { BoostIcon } from './Icons'

interface BoostSlotProps {
  boost: Boost
  managerName: string
  used: boolean
  editing: boolean
  /** Set on the coin that was just tapped. Changing it replays the flip animation. */
  popCount?: number
  onToggle: () => void
}

/** One coin plus its Ready / Used / Unused label. A button while editing, plain otherwise. */
export function BoostSlot({ boost, managerName, used, editing, popCount, onToggle }: BoostSlotProps) {
  const word = used ? 'Used' : boost.counts ? 'Ready' : 'Unused'
  const label = `${managerName}, ${boost.label}: ${used ? 'used' : 'ready'}${boost.counts ? '' : ' (no use in playoffs)'}`
  const className = used ? 'slot used' : 'slot'

  const content = (
    <>
      <span key={popCount ?? 0} className={popCount ? 'coin pop' : 'coin'}>
        <BoostIcon boost={boost.key} />
      </span>
      <span className="state">{word}</span>
    </>
  )

  if (editing) {
    return (
      <button type="button" className={className} aria-label={label} onClick={onToggle}>
        {content}
      </button>
    )
  }
  return (
    <div className={className} role="img" aria-label={label}>
      {content}
    </div>
  )
}
