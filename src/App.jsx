import { useState, useCallback } from 'react'
import wordsData from './data/words.json'
import Header from './components/Header.jsx'
import IntroScreen from './components/IntroScreen.jsx'
import GameScreen from './components/GameScreen.jsx'
import GameOverScreen from './components/GameOverScreen.jsx'

const TOTAL_ROUNDS = 5

function shuffleArray(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function App() {
  const [screen, setScreen] = useState('intro') // 'intro' | 'game' | 'gameover'
  const [difficulty, setDifficulty] = useState('everyday')
  const [roundWords, setRoundWords] = useState([])
  const [currentRound, setCurrentRound] = useState(0)
  const [totalScore, setTotalScore] = useState(0)
  const [history, setHistory] = useState([]) // { word, cluesUsed, points }

  const startGame = useCallback(() => {
    const pool = wordsData[difficulty]
    const selected = shuffleArray(pool).slice(0, TOTAL_ROUNDS)
    setRoundWords(selected)
    setCurrentRound(0)
    setTotalScore(0)
    setHistory([])
    setScreen('game')
  }, [difficulty])

  const handleRoundComplete = useCallback((wordEntry, cluesUsed, points) => {
    setTotalScore(prev => prev + points)
    setHistory(prev => [...prev, { word: wordEntry.word, cluesUsed, points }])

    setTimeout(() => {
      if (currentRound + 1 >= TOTAL_ROUNDS) {
        setScreen('gameover')
      } else {
        setCurrentRound(prev => prev + 1)
      }
    }, 1800)
  }, [currentRound])

  const handlePlayAgain = useCallback(() => {
    setScreen('intro')
  }, [])

  return (
    <div className="app-container">
      <Header />
      {screen === 'intro' && (
        <IntroScreen
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
          onStart={startGame}
        />
      )}
      {screen === 'game' && roundWords.length > 0 && (
        <GameScreen
          key={currentRound}
          wordEntry={roundWords[currentRound]}
          round={currentRound + 1}
          totalRounds={TOTAL_ROUNDS}
          totalScore={totalScore}
          onRoundComplete={handleRoundComplete}
        />
      )}
      {screen === 'gameover' && (
        <GameOverScreen
          totalScore={totalScore}
          maxScore={TOTAL_ROUNDS * 4}
          history={history}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </div>
  )
}
