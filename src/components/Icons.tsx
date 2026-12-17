import type { ReactNode } from 'react'
import type { BoostKey } from '../types'

function Icon({ children, strokeWidth = 2 }: { children: ReactNode; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

const BOOST_PATHS: Record<BoostKey, { strokeWidth: number; paths: ReactNode }> = {
  insurance: {
    strokeWidth: 2.1,
    paths: (
      <>
        <path d="M21.5 12a9.5 9.5 0 0 0-19 0z" />
        <path d="M12 12v7a2 2 0 0 0 4 0" />
      </>
    ),
  },
  shield: {
    strokeWidth: 2.1,
    paths: (
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    ),
  },
  steal: {
    strokeWidth: 2.2,
    paths: (
      <>
        <path d="M16 3l4 4-4 4" />
        <path d="M20 7H4" />
        <path d="M8 21l-4-4 4-4" />
        <path d="M4 17h16" />
      </>
    ),
  },
  allin: {
    strokeWidth: 2,
    paths: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14a8 3 0 0 0 16 0V5" />
        <path d="M4 12a8 3 0 0 0 16 0" />
      </>
    ),
  },
}

export function BoostIcon({ boost }: { boost: BoostKey }) {
  const { strokeWidth, paths } = BOOST_PATHS[boost]
  return <Icon strokeWidth={strokeWidth}>{paths}</Icon>
}

export function CheckIcon() {
  return (
    <Icon strokeWidth={2.6}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Icon>
  )
}

export function UndoIcon() {
  return (
    <Icon strokeWidth={2.3}>
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </Icon>
  )
}

export function PlusIcon() {
  return (
    <Icon strokeWidth={2.6}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  )
}

export function CloseIcon() {
  return (
    <Icon strokeWidth={3}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Icon>
  )
}
