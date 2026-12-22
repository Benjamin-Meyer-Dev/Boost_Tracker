import { BOOSTS } from '../data/boosts'
import type { BoardStats } from '../lib/board'
import type { Board } from '../types'
import { BoostIcon } from './Icons'
import { ManagerRow } from './ManagerRow'

interface BoardTableProps {
  board: Board
  stats: BoardStats
}

export function BoardTable({ board, stats }: BoardTableProps) {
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
                  {boost.counts ? (
                    `${stats.left[boost.key]} left`
                  ) : (
                    <>
                      {stats.used[boost.key]} used<span className="h-note"> · no use in playoffs</span>
                    </>
                  )}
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
              No managers on the board.
            </td>
          </tr>
        ) : (
          board.managers.map((manager) => <ManagerRow key={manager.name} manager={manager} />)
        )}
      </tbody>
    </table>
  )
}
