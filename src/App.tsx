import { BoardTable } from './components/BoardTable'
import { Header } from './components/Header'
import { TickMarks } from './components/TickMarks'
import { boardStats, buildBoard } from './lib/board'

const board = buildBoard()
const stats = boardStats(board)

export default function App() {
  return (
    <main className="page">
      <Header managerCount={board.managers.length} updated={board.updated} total={stats.total} />
      <TickMarks />
      <BoardTable board={board} stats={stats} />
    </main>
  )
}
