import { useEffect, useRef, useState } from 'react'
import GameBoard from './components/GameBoard'
import Keyboard from './components/Keyboard'
import './App.css'

function App() {
  const [solutionWord] = useState('REACT')
  const [currentGuess, setCurrentGuess] = useState('')
  const [pastGuesses, setPastGuesses] = useState([])
  const [evaluations, setEvaluations] = useState([])
  const [keyStatuses, setKeyStatuses] = useState({})
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS')
  const [message, setMessage] = useState('')
  const messageTimer = useRef(null)

  const showMessage = (text) => {
    setMessage(text)
    window.clearTimeout(messageTimer.current)
    messageTimer.current = window.setTimeout(() => setMessage(''), 1800)
  }

  const evaluateGuess = (guess) => {
    const statuses = Array(5).fill('absent')
    const remaining = solutionWord.split('')

    for (let index = 0; index < 5; index += 1) {
      if (guess[index] === solutionWord[index]) {
        statuses[index] = 'correct'
        remaining[index] = null
      }
    }

    for (let index = 0; index < 5; index += 1) {
      if (statuses[index] === 'correct') continue
      const matchIndex = remaining.indexOf(guess[index])
      if (matchIndex !== -1) {
        statuses[index] = 'present'
        remaining[matchIndex] = null
      }
    }

    return statuses
  }

  const submitGuess = () => {
    if (gameStatus !== 'IN_PROGRESS') return
    if (currentGuess.length !== 5) {
      showMessage('Not enough letters')
      return
    }

    const guess = currentGuess
    const result = evaluateGuess(guess)
    const nextGuesses = [...pastGuesses, guess]

    setPastGuesses(nextGuesses)
    setEvaluations((previous) => [...previous, result])
    setCurrentGuess('')

    setKeyStatuses((previous) => {
      const priority = { absent: 1, present: 2, correct: 3 }
      const next = { ...previous }
      guess.split('').forEach((letter, index) => {
        const status = result[index]
        if (!next[letter] || priority[status] > priority[next[letter]]) {
          next[letter] = status
        }
      })
      return next
    })

    if (guess === solutionWord) {
      setGameStatus('WON')
      showMessage('Splendid!')
    } else if (nextGuesses.length === 6) {
      setGameStatus('LOST')
    }
  }

  const handleKey = (key) => {
    if (gameStatus !== 'IN_PROGRESS') return
    if (key === 'ENTER') submitGuess()
    else if (key === 'BACK') setCurrentGuess((previous) => previous.slice(0, -1))
    else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key)
    }
  }

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (event.key === 'Enter') handleKey('ENTER')
      else if (event.key === 'Backspace') handleKey('BACK')
      else if (/^[a-zA-Z]$/.test(event.key)) handleKey(event.key.toUpperCase())
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  useEffect(() => () => window.clearTimeout(messageTimer.current), [])

  const resetGame = () => {
    setCurrentGuess('')
    setPastGuesses([])
    setEvaluations([])
    setKeyStatuses({})
    setGameStatus('IN_PROGRESS')
    setMessage('')
  }

  return (
    <div className="app">
      <header className="title-bar">
        <h1>WORDLE</h1>
      </header>

      {message && <div className="toast" role="status">{message}</div>}

      <GameBoard
        pastGuesses={pastGuesses}
        evaluations={evaluations}
        currentGuess={currentGuess}
        gameStatus={gameStatus}
      />
      <Keyboard onKey={handleKey} keyStatuses={keyStatuses} />

      {gameStatus !== 'IN_PROGRESS' && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="result-title">
          <div className="modal">
            <h2 id="result-title">{gameStatus === 'WON' ? 'You won!' : 'Game over'}</h2>
            <p>{gameStatus === 'WON'
              ? `Solved in ${pastGuesses.length} ${pastGuesses.length === 1 ? 'guess' : 'guesses'}.`
              : `The word was ${solutionWord}.`}</p>
            <button type="button" onClick={resetGame}>Play again</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
