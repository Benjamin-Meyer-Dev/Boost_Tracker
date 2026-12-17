import { useEffect, useRef, useState } from 'react'
import { BoardTable } from './components/BoardTable'
import { EditDock, type DockMessage } from './components/EditDock'
import { Header } from './components/Header'
import type { Pop } from './components/ManagerRow'
import { TickMarks } from './components/TickMarks'
import { BOOSTS } from './data/boosts'
import { useBoard } from './hooks/useBoard'
import { boardStats } from './lib/board'
import type { BoostKey } from './types'

const HINT: DockMessage = { text: 'Tap any coin to switch it between ready and used.' }

function labelOf(key: BoostKey) {
  return BOOSTS.find((b) => b.key === key)?.label ?? key
}

export default function App() {
  const { board, canUndo, toggle, add, remove, undo } = useBoard()
  const stats = boardStats(board)

  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState<DockMessage>(HINT)
  const [pop, setPop] = useState<Pop | null>(null)
  const [freshName, setFreshName] = useState<string | null>(null)

  const editButtonRef = useRef<HTMLButtonElement>(null)
  // Selector to focus after the next render, e.g. the next row's remove button after a removal.
  const focusAfterRender = useRef<string | null>(null)

  useEffect(() => {
    if (!focusAfterRender.current) return
    document.querySelector<HTMLElement>(focusAfterRender.current)?.focus()
    focusAfterRender.current = null
  })

  function startEditing() {
    setMessage(HINT)
    setEditing(true)
  }

  function stopEditing() {
    setEditing(false)
    setPop(null)
    setFreshName(null)
    editButtonRef.current?.focus()
  }

  function handleToggle(name: string, key: BoostKey) {
    const manager = board.managers.find((m) => m.name === name)
    if (!manager) return
    const nowUsed = !manager.used[key]
    toggle(name, key)
    setPop((p) => ({ name, key, count: (p?.count ?? 0) + 1 }))
    setMessage({ text: `${name}: ${labelOf(key)} marked ${nowUsed ? 'used' : 'ready'}.` })
  }

  function handleRemove(name: string, index: number) {
    remove(name)
    const remaining = board.managers.length - 1
    focusAfterRender.current = remaining > 0 ? `[data-rm-index="${Math.min(index, remaining - 1)}"]` : '#undo-btn'
    setMessage({ text: `Removed ${name}. Tap Undo to bring them back.` })
  }

  function handleAdd(name: string) {
    const result = add(name)
    if (!result.ok) {
      setMessage({ text: result.error, warn: true })
      return false
    }
    setFreshName(result.name)
    setMessage({ text: `Added ${result.name}.` })
    return true
  }

  function handleUndo() {
    if (!canUndo) return
    undo()
    setPop(null)
    setMessage({ text: 'Undone.' })
  }

  // Keyboard shortcuts while editing: Esc to finish, Ctrl/Cmd+Z to undo.
  useEffect(() => {
    if (!editing) return
    function onKeyDown(event: KeyboardEvent) {
      const inInput = document.activeElement instanceof HTMLInputElement
      if (event.key === 'Escape' && !inInput) {
        stopEditing()
      } else if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === 'z' && !inInput) {
        event.preventDefault()
        handleUndo()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  })

  return (
    <div className={editing ? 'app editing' : 'app'}>
      <main className="page">
        <Header
          managerCount={board.managers.length}
          updated={board.updated}
          total={stats.total}
          editing={editing}
          onToggleEditing={editing ? stopEditing : startEditing}
          editButtonRef={editButtonRef}
        />
        <TickMarks />
        <BoardTable
          board={board}
          stats={stats}
          editing={editing}
          pop={pop}
          freshName={freshName}
          onToggle={handleToggle}
          onRemove={handleRemove}
        />
      </main>

      {editing && (
        <EditDock message={message} canUndo={canUndo} onAdd={handleAdd} onUndo={handleUndo} onDone={stopEditing} />
      )}
    </div>
  )
}
