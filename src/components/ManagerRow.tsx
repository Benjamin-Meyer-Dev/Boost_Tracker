import { COUNTED_BOOSTS, BOOSTS } from '../data/boosts'
import { boostsLeft } from '../lib/board'
import type { BoostKey, Manager } from '../types'
import { BoostSlot } from './BoostSlot'
import { CloseIcon } from './Icons'

export interface Pop {
  name: string
  key: BoostKey
  count: number
}

interface ManagerRowProps {
  manager: Manager
  index: number
  editing: boolean
  fresh: boolean
  pop: Pop | null
  onToggle: (name: string, key: BoostKey) => void
  onRemove: (name: string, index: number) => void
}

export function ManagerRow({ manager, index, editing, fresh, pop, onToggle, onRemove }: ManagerRowProps) {
  const left = boostsLeft(manager)

  return (
    <tr className={fresh ? 'fresh' : undefined}>
      <th scope="row" className="c-name">
        <div className="nwrap">
          {editing && (
            <button
              type="button"
              className="rm"
              data-rm-index={index}
              aria-label={`Remove ${manager.name}`}
              onClick={() => onRemove(manager.name, index)}
            >
              <CloseIcon />
            </button>
          )}
          <div className="ntext">
            <span className="nm" title={manager.name}>
              {manager.name}
            </span>
            <span className="nleft">
              {left} of {COUNTED_BOOSTS.length} left
            </span>
          </div>
        </div>
      </th>
      {BOOSTS.map((boost) => (
        <td key={boost.key} className={boost.counts ? 'c-coin' : 'c-coin off'}>
          <BoostSlot
            boost={boost}
            managerName={manager.name}
            used={manager.used[boost.key]}
            editing={editing}
            popCount={pop && pop.name === manager.name && pop.key === boost.key ? pop.count : undefined}
            onToggle={() => onToggle(manager.name, boost.key)}
          />
        </td>
      ))}
    </tr>
  )
}
