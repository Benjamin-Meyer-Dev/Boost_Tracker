interface HeaderProps {
  managerCount: number
  updated: string
  total: number
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatFull(iso: string) {
  return new Date(iso).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })
}

export function Header({ managerCount, updated, total }: HeaderProps) {
  return (
    <header>
      <h1>Fantasy football boost tracker</h1>
      <p className="meta">
        {managerCount} {managerCount === 1 ? 'manager' : 'managers'} &middot; Updated{' '}
        <time dateTime={updated} title={formatFull(updated)}>
          {formatDate(updated)}
        </time>
      </p>

      <div className="total">
        <div className="total-num">{total}</div>
        <div className="total-text">
          <b>boosts still in play</b>
          <span>Insurance Policy, Shield and Steal</span>
        </div>
      </div>
    </header>
  )
}
