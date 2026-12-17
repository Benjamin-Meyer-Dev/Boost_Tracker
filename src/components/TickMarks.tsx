const TICKS = Array.from({ length: 17 }, (_, i) => i)

/** The row of chalk hash marks between the header and the board. */
export function TickMarks() {
  return (
    <div className="ticks" aria-hidden="true">
      {TICKS.map((i) => (
        <i key={i} />
      ))}
    </div>
  )
}
