import { BOOSTS } from '../data/boosts'
import type { BoardStats } from '../lib/board'
import type { Board, BoostKey } from '../types'
import { BoostIcon } from './Icons'
import { ManagerRow, type Pop } from './ManagerRow'

interface BoardTableProps {
  board: Board
  stats: BoardStats
  editing: boolean
  pop: Pop | null
  freshName: string | null
  onToggle: (name: string, key: BoostKey) => void
  onRemove: (name: string, index: number) => void
}

export function BoardTable({ board, stats, editing, pop, freshName, onToggle, onRemove }: BoardTableProps) {
  return (
    <table className="board">
      <caption className="sr-only">
        Boosts for each manager. All In can&rsquo;t be played in the playoffs and isn&rsquo;t counted.
      </caption>
      <colgroup>
        <col className="w-name" />
        {BOOSTS.map((boost) => (
          <col key={boost.key} className="w-boost" />
        ))}
      </colgroup>

      <thead>
        <tr>
          <th scope="col" className="h-name">
            Manager
          </th>
          {BOOSTS.map((boost) => (
            <th key={boost.key} scope="col" className={boost.counts ? 'h-boost' : 'h-boost off'}>
              <div className="h-wrap">
                <span className="h-icon">
                  <BoostIcon boost={boost.key} />
                </span>
                <span className="h-label">{boost.label}</span>
                <span className="h-count">
                  {boost.counts
                    ? `${stats.left[boost.key]} left`
                    : `${stats.used[boost.key]} used \u00b7 no use in playoffs`}
                </span>
              </div>
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {board.managers.length === 0 ? (
          <tr>
            <td colSpan={BOOSTS.length + 1} className="empty">
              No managers on the board. {editing ? 'Add one below.' : 'Tap Edit board to add some.'}
            </td>
          </tr>
        ) : (
          board.managers.map((manager, index) => (
            <ManagerRow
              key={manager.name}
              manager={manager}
              index={index}
              editing={editing}
              fresh={manager.name === freshName}
              pop={pop}
              onToggle={onToggle}
              onRemove={onRemove}
            />
          ))
        )}
      </tbody>
    </table>
  )
}
