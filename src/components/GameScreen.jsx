import { useState, useRef, useEffect } from 'react'

const CLUE_META = [
  { key: 'clue1', label: 'Definition', icon: '📜', points: 4 },
  { key: 'clue2', label: 'Synonyms', icon: '🔗', points: 3 },
  { key: 'clue3', label: 'Fill in the Blank', icon: '✏️', points: 2 },
  { key: 'clue4', label: 'Letter Hint', icon: '🔤', points: 1 },
]

export default function GameScreen({
  wordEntry,
  round,
  totalRounds,
  totalScore,
  onRoundComplete,
}) {
  const [clueIndex, setClueIndex] = useState(0) // 0-3
  const [guess, setGuess] = useState('')
  const [feedback, setFeedback] = useState(null) // null | 'correct' | 'wrong' | 'reveal'
  const [roundOver, setRoundOver] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!roundOver && inputRef.current) {
      inputRef.current.focus()
    }
  }, [clueIndex, roundOver])

  const currentClue = CLUE_META[clueIndex]
  const potentialPoints = currentClue.points

  const handleGuess = () => {
    const trimmed = guess.trim().toLowerCase()
    if (!trimmed) return

    if (trimmed === wordEntry.word.toLowerCase()) {
      // Correct!
      setFeedback('correct')
      setRoundOver(true)
      onRoundComplete(wordEntry, clueIndex + 1, potentialPoints)
    } else {
      // Wrong
      setFeedback('wrong')
      setGuess('')
      // Auto-clear wrong feedback
      setTimeout(() => {
        if (!roundOver) setFeedback(null)
      }, 1200)
    }
  }

  const handleRevealNext = () => {
    if (clueIndex < 3) {
      setClueIndex((prev) => prev + 1)
      setFeedback(null)
      setGuess('')
    }
  }

  const handleSkip = () => {
    // Player gives up after all 4 clues
    setFeedback('reveal')
    setRoundOver(true)
    onRoundComplete(wordEntry, 5, 0) // 0 points
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !roundOver) {
      handleGuess()
    }
  }

  const progressPercent = (round / totalRounds) * 100

  return (
    <div className="game">
      {/* Progress */}
      <div className="game__progress">
        <div className="progress-bar">
          <div
            className="progress-bar__fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="game__round-info">
          Round <strong>{round}</strong> / {totalRounds}
        </span>
      </div>

      {/* Score */}
      <div className="game__score-display">
        Total Score: <span className="score-value">{totalScore}</span>
      </div>

      {/* Clue Card */}
      <div className="clue-area">
        <div className="clue-card slide-in" key={clueIndex}>
          <div className="clue-header">
            <span className="clue-label">
              <span className="clue-label__icon">{currentClue.icon}</span>
              Clue {clueIndex + 1}: {currentClue.label}
            </span>
            <span className="clue-points">
              Worth <strong>{potentialPoints} pt{potentialPoints !== 1 ? 's' : ''}</strong>
            </span>
          </div>
          <div className="clue-content">
            {wordEntry[currentClue.key]}
          </div>

          {/* Clue step indicators */}
          <div className="clue-steps">
            {CLUE_META.map((_, i) => (
              <div
                key={i}
                className={`clue-step ${i === clueIndex ? 'active' : ''} ${i < clueIndex ? 'past' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Guess Input */}
      {!roundOver && (
        <div className="guess-area">
          <div className="guess-input-row">
            <input
              ref={inputRef}
              type="text"
              className="guess-input"
              placeholder="Type your guess..."
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={roundOver}
              id="guess-input"
              autoComplete="off"
              spellCheck="false"
            />
            <button
              className="btn btn-primary"
              onClick={handleGuess}
              disabled={!guess.trim() || roundOver}
              id="submit-guess-btn"
            >
              Guess
            </button>
          </div>
          <div className="guess-actions">
            {clueIndex < 3 && (
              <button
                className="btn btn-secondary"
                onClick={handleRevealNext}
                id="next-clue-btn"
              >
                Reveal Next Clue (−{potentialPoints - CLUE_META[clueIndex + 1].points} pt)
              </button>
            )}
            {clueIndex === 3 && (
              <button
                className="btn btn-ghost"
                onClick={handleSkip}
                id="give-up-btn"
              >
                I don't know — reveal the word
              </button>
            )}
          </div>
        </div>
      )}

      {/* Feedback */}
      {feedback === 'correct' && (
        <div className="feedback feedback--correct">
          🎉 Correct! You cracked the case!
          <span className="word-reveal">{wordEntry.word}</span>
          +{potentialPoints} point{potentialPoints !== 1 ? 's' : ''}
        </div>
      )}
      {feedback === 'wrong' && (
        <div className="feedback feedback--wrong">
          ❌ Not quite — keep investigating!
        </div>
      )}
      {feedback === 'reveal' && (
        <div className="feedback feedback--reveal">
          The word was:
          <span className="word-reveal">{wordEntry.word}</span>
          +0 points
        </div>
      )}
    </div>
  )
}
