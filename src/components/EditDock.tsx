import { useEffect, useRef, useState, type FormEvent } from 'react'
import { MAX_NAME_LENGTH } from '../lib/board'
import { CheckIcon, PlusIcon, UndoIcon } from './Icons'

export interface DockMessage {
  text: string
  warn?: boolean
}

interface EditDockProps {
  message: DockMessage
  canUndo: boolean
  /** Returns true when the manager was added. */
  onAdd: (name: string) => boolean
  onUndo: () => void
  onDone: () => void
}

/** The bar pinned to the bottom of the screen while editing. */
export function EditDock({ message, canUndo, onAdd, onUndo, onDone }: EditDockProps) {
  const [name, setName] = useState('')
  const dockRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Tell the page how tall the dock is so the last rows never sit underneath it.
  useEffect(() => {
    const dock = dockRef.current
    if (!dock) return
    const root = document.documentElement
    const update = () => root.style.setProperty('--dock-h', `${dock.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(dock)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--dock-h')
    }
  }, [])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (onAdd(name)) {
      setName('')
      inputRef.current?.focus()
    } else {
      inputRef.current?.select()
    }
  }

  return (
    <div className="dock" ref={dockRef}>
      <div className="dock-inner">
        <p className={message.warn ? 'dock-msg warn' : 'dock-msg'} aria-live="polite">
          {message.text}
        </p>
        <form className="add" autoComplete="off" onSubmit={handleSubmit}>
          <label htmlFor="add-name" className="sr-only">
            New manager name
          </label>
          <input
            ref={inputRef}
            id="add-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={MAX_NAME_LENGTH}
            placeholder="New manager"
            enterKeyHint="done"
            autoCapitalize="words"
            spellCheck={false}
          />
          <button type="submit" className="btn btn-chalk">
            <PlusIcon />
            <span>Add</span>
          </button>
        </form>
        <button type="button" id="undo-btn" className="btn btn-ghost" disabled={!canUndo} onClick={onUndo}>
          <UndoIcon />
          <span>Undo</span>
        </button>
        <button type="button" id="done-btn" className="btn btn-pylon" onClick={onDone}>
          <CheckIcon />
          <span>Done</span>
        </button>
      </div>
    </div>
  )
}
