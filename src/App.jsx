import { useState } from 'react'
import Board from './components/Board.jsx'
import { emptyBoard, findConflicts } from './utils/sudoku.js'

export default function App() {
  const [board, setBoard] = useState(emptyBoard)
  const [conflictingCells, setConflictingCells] = useState([])
  const [message, setMessage] = useState(null)

  // Keeps the last digit typed (so typing over a cell replaces it); only 1-9 or empty is allowed.
  // Any edit removes the old result and highlights.
  const handleChange = (row, col, value) => {
    const digit = value.slice(-1)
    if (digit && !/^[1-9]$/.test(digit)) return
    setBoard((prev) => prev.map((r, i) => (i === row ? r.map((v, j) => (j === col ? digit : v)) : r)))
    setConflictingCells([])
    setMessage(null)
  }

  const validate = () => {
    const conflicts = findConflicts(board)
    setConflictingCells(conflicts)
    setMessage(
      conflicts.length
        ? { type: 'error', text: 'Invalid Sudoku! Conflicts found.' }
        : { type: 'success', text: 'Sudoku is valid so far!' },
    )
  }

  const clearBoard = () => {
    setBoard(emptyBoard())
    setConflictingCells([])
    setMessage(null)
  }

  return (
    <main className="app card">
      <h1 className="title">Sudoku Validator</h1>
      <p className="muted">Enter numbers 1-9 and validate the board.</p>

      <Board board={board} conflictingCells={conflictingCells} onChange={handleChange} />

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={validate}>
          Validate
        </button>
        <button type="button" className="btn btn-outline" onClick={clearBoard}>
          Clear
        </button>
      </div>

      {message && (
        <p className={`message ${message.type}`} role="status">
          {message.text}
        </p>
      )}
    </main>
  )
}
