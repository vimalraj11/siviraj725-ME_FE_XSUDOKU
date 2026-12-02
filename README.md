# XSudoku

React + Vite Sudoku validator: fill in a 9x9 grid and check it for rule conflicts.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- `div.board` holds 81 `input.cell` boxes that accept only 1-9.
- Validate checks every row, column and 3x3 box (`src/utils/sudoku.js`), ignoring empty cells.
- Conflicts: the duplicate cells get the `invalid` class and "Invalid Sudoku! Conflicts found." shows.
- No conflicts: "Sudoku is valid so far!"
- Editing a cell or clicking Clear removes the message and the highlighting; Clear also empties the board.

## Deploy (Vercel)

```bash
npx vercel --prod
```
