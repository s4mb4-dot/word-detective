const DIFFICULTIES = [
  {
    key: 'everyday',
    name: 'Everyday English',
    desc: 'Common words every English speaker should know',
    icon: '📖',
  },
  {
    key: 'academic',
    name: 'Academic English',
    desc: 'Words common in professional and scholarly writing',
    icon: '🎓',
  },
  {
    key: 'gre',
    name: 'GRE Level',
    desc: 'Advanced vocabulary for standardized test preparation',
    icon: '🧠',
  },
]

export default function IntroScreen({ difficulty, onDifficultyChange, onStart }) {
  return (
    <div className="intro">
      <p className="intro__description">
        A mystery word lurks in the shadows. You'll receive <strong>4 progressive clues</strong> to
        crack each case. Guess early for maximum points — or play it safe and wait for more
        evidence.
        <br /><br />
        <strong>5 rounds</strong> per game &bull; <strong>20 points</strong> max &bull; How sharp is your vocabulary?
      </p>

      <div className="difficulty-selector">
        <span className="difficulty-selector__label">Select Difficulty</span>
        <div className="difficulty-options">
          {DIFFICULTIES.map((d) => (
            <label
              key={d.key}
              className={`difficulty-option ${difficulty === d.key ? 'selected' : ''}`}
              id={`difficulty-${d.key}`}
            >
              <input
                type="radio"
                name="difficulty"
                value={d.key}
                checked={difficulty === d.key}
                onChange={() => onDifficultyChange(d.key)}
              />
              <span className="difficulty-option__radio" />
              <span className="difficulty-option__content">
                <span className="difficulty-option__name">
                  {d.icon} {d.name}
                </span>
                <span className="difficulty-option__desc">{d.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <button className="btn btn-primary" onClick={onStart} id="start-game-btn">
        Start Investigation
      </button>
    </div>
  )
}
