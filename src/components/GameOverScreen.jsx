function getVerdict(score, max) {
  const pct = score / max
  if (pct === 1) return { badge: '🏆', message: 'Perfect score! You are the Master Detective!' }
  if (pct >= 0.75) return { badge: '🕵️', message: 'Outstanding work, Detective. Sharp instincts!' }
  if (pct >= 0.5) return { badge: '🔎', message: 'Good investigative work. Room to sharpen your skills.' }
  if (pct >= 0.25) return { badge: '📋', message: 'The trail went cold a few times. Keep practicing!' }
  return { badge: '🗂️', message: 'Tough cases today. Study up and try again, rookie.' }
}

export default function GameOverScreen({ totalScore, maxScore, history, onPlayAgain }) {
  const { badge, message } = getVerdict(totalScore, maxScore)

  return (
    <div className="game-over">
      <div className="game-over__badge">{badge}</div>
      <h2 className="game-over__title">Case Closed</h2>

      <div className="game-over__score-box">
        <div className="game-over__score-label">Final Score</div>
        <div className="game-over__score-value">{totalScore}</div>
        <div className="game-over__score-max">out of {maxScore}</div>
      </div>

      <p className="game-over__message">"{message}"</p>

      {/* Score History */}
      <div className="score-history">
        <h3 className="score-history__title">Case File Summary</h3>
        <table className="score-history__table">
          <thead>
            <tr>
              <th>#</th>
              <th>Word</th>
              <th>Clues Used</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {history.map((entry, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td className="score-history__word">{entry.word}</td>
                <td>
                  {entry.cluesUsed <= 4
                    ? `${entry.cluesUsed} of 4`
                    : 'Gave up'}
                </td>
                <td
                  className={
                    entry.points > 0
                      ? 'score-history__points'
                      : 'score-history__points score-history__points--zero'
                  }
                >
                  {entry.points > 0 ? `+${entry.points}` : '0'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="btn btn-primary" onClick={onPlayAgain} id="play-again-btn">
        New Investigation
      </button>
    </div>
  )
}
