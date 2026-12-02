export default function Board({ board, conflictingCells, onChange }) {
  return (
    <div className="board">
      {board.map((row, r) =>
        row.map((value, c) => {
          const classes = ['cell']
          if (c === 2 || c === 5) classes.push('box-right')
          if (r === 2 || r === 5) classes.push('box-bottom')
          if (conflictingCells.includes(`${r}-${c}`)) classes.push('invalid')

          return (
            <input
              key={`${r}-${c}`}
              type="text"
              inputMode="numeric"
              className={classes.join(' ')}
              value={value}
              onChange={(e) => onChange(r, c, e.target.value)}
              aria-label={`Row ${r + 1}, column ${c + 1}`}
            />
          )
        }),
      )}
    </div>
  )
}
