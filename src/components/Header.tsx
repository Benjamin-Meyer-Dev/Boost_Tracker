import { useState, type Ref } from 'react'
import { CheckIcon } from './Icons'

interface HeaderProps {
  managerCount: number
  updated: string
  total: number
  editing: boolean
  onToggleEditing: () => void
  editButtonRef: Ref<HTMLButtonElement>
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatFull(iso: string) {
  return new Date(iso).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })
}

/** The big orange number. Gives a small bump whenever the value changes. */
function TotalNumber({ value }: { value: number }) {
  const [previous, setPrevious] = useState(value)
  const [bumps, setBumps] = useState(0)
  if (previous !== value) {
    setPrevious(value)
    setBumps((n) => n + 1)
  }
  return (
    <div key={bumps} className={bumps ? 'total-num bump' : 'total-num'}>
      {value}
    </div>
  )
}

export function Header({ managerCount, updated, total, editing, onToggleEditing, editButtonRef }: HeaderProps) {
  return (
    <header>
      <h1>Fantasy football boost tracker</h1>
      <p className="meta">
        {managerCount} {managerCount === 1 ? 'manager' : 'managers'} &middot; Updated{' '}
        <time dateTime={updated} title={formatFull(updated)}>
          {formatDate(updated)}
        </time>
      </p>

      <div className="total" role="status">
        <TotalNumber value={total} />
        <div className="total-text">
          <b>boosts still in play</b>
          <span>Insurance Policy, Shield and Steal</span>
        </div>
      </div>

      <button
        ref={editButtonRef}
        type="button"
        className="btn btn-pylon edit-btn"
        aria-pressed={editing}
        onClick={onToggleEditing}
      >
        {editing ? (
          <>
            <CheckIcon />
            <span>Done editing</span>
          </>
        ) : (
          <span>Edit board</span>
        )}
      </button>
    </header>
  )
}
