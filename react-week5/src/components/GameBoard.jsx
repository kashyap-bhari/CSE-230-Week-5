import Row from './Row'

function GameBoard({ pastGuesses, evaluations, currentGuess, gameStatus }) {
  const currentRow = pastGuesses.length

  return (
    <main className="game-board" aria-label="Word game board">
      {Array.from({ length: 6 }, (_, rowIndex) => {
        const guess = rowIndex < pastGuesses.length
          ? pastGuesses[rowIndex]
          : rowIndex === currentRow && gameStatus === 'IN_PROGRESS'
            ? currentGuess
            : ''

        return (
          <Row
            key={rowIndex}
            guess={guess}
            evaluation={evaluations[rowIndex]}
            isCurrent={rowIndex === currentRow}
          />
        )
      })}
    </main>
  )
}

export default GameBoard
