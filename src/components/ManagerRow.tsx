import { COUNTED_BOOSTS, BOOSTS } from '../data/boosts'
import { boostsLeft } from '../lib/board'
import type { Manager } from '../types'
import { BoostSlot } from './BoostSlot'

export function ManagerRow({ manager }: { manager: Manager }) {
  const left = boostsLeft(manager)

  return (
    <tr>
      <th scope="row" className="c-name">
        <span className="who">
          <span className="nm" title={manager.name}>
            {manager.name}
          </span>
          <span className="handle">{manager.handle}</span>
        </span>
        <span className="nleft">
          {left} of {COUNTED_BOOSTS.length} left
        </span>
      </th>
      {BOOSTS.map((boost) => (
        <td key={boost.key} className={boost.counts ? 'c-coin' : 'c-coin off'}>
          <BoostSlot boost={boost} managerName={manager.name} used={manager.used[boost.key]} />
        </td>
      ))}
    </tr>
  )
}
