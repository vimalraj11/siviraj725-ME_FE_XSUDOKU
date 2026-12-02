export const emptyBoard = () => Array.from({ length: 9 }, () => Array(9).fill(''))

// [row, col] positions for each row, column and 3x3 box (boxes numbered 0-8, left to right).
const rowCells = (r) => Array.from({ length: 9 }, (_, c) => [r, c])
const colCells = (c) => Array.from({ length: 9 }, (_, r) => [r, c])
const boxCells = (b) => {
  const startRow = Math.floor(b / 3) * 3
  const startCol = (b % 3) * 3
  return Array.from({ length: 9 }, (_, i) => [startRow + Math.floor(i / 3), startCol + (i % 3)])
}

// Empty cells are ignored; a repeated number makes the group invalid.
function hasNoDuplicates(board, cells) {
  const seen = new Set()
  for (const [r, c] of cells) {
    const value = board[r][c]
    if (!value) continue
    if (seen.has(value)) return false
    seen.add(value)
  }
  return true
}

export const isValidRow = (board, r) => hasNoDuplicates(board, rowCells(r))
export const isValidColumn = (board, c) => hasNoDuplicates(board, colCells(c))
export const isValidBox = (board, b) => hasNoDuplicates(board, boxCells(b))

// Positions in a group whose number appears more than once.
function duplicatesIn(board, cells) {
  const counts = {}
  cells.forEach(([r, c]) => {
    const value = board[r][c]
    if (value) counts[value] = (counts[value] || 0) + 1
  })
  return cells.filter(([r, c]) => counts[board[r][c]] > 1)
}

/** Returns the conflicting cells as "row-col" keys, e.g. ["0-0", "0-4"]. Empty means valid. */
export function findConflicts(board) {
  const conflicts = new Set()
  const add = (cells) => duplicatesIn(board, cells).forEach(([r, c]) => conflicts.add(`${r}-${c}`))

  for (let i = 0; i < 9; i++) {
    if (!isValidRow(board, i)) add(rowCells(i))
    if (!isValidColumn(board, i)) add(colCells(i))
    if (!isValidBox(board, i)) add(boxCells(i))
  }
  return [...conflicts]
}
