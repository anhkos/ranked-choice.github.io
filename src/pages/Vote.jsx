import { useState } from 'react'

export default function Vote({ election, ballotCount, onSubmit, onResults }) {
  const [ranking, setRanking] = useState([])

  const toggleCandidate = (name) => {
    setRanking(prev =>
      prev.includes(name)
        ? prev.filter(c => c !== name)
        : [...prev, name]
    )
  }

  const handleSubmit = () => {
    if (ranking.length === 0) return
    onSubmit([...ranking])
    setRanking([])
  }

  return (
    <div>
      <div className="page-section">
        <h1>{election.title}</h1>
        <p className="text-muted mt-1">
          Click candidates in order of preference — 1st choice first.
          Click a ranked candidate again to remove it from your ranking.
        </p>
      </div>

      <div className="ballot-strip">
        <strong>{ballotCount}</strong>
        {ballotCount === 1 ? ' ballot submitted' : ' ballots submitted'}
        {ballotCount > 0 && (
          <button
            className="btn btn-secondary"
            style={{ marginLeft: 'auto', fontSize: '0.875rem', padding: '0.25rem 0.875rem' }}
            onClick={onResults}
          >
            Close voting &amp; see results →
          </button>
        )}
      </div>

      <div className="candidates-list">
        {election.candidates.map(name => {
          const rankPos = ranking.indexOf(name)
          const isRanked = rankPos >= 0
          return (
            <button
              key={name}
              className={`candidate-btn${isRanked ? ' is-ranked' : ''}`}
              onClick={() => toggleCandidate(name)}
            >
              <span>{name}</span>
              {isRanked ? (
                <span className="rank-indicator">{rankPos + 1}</span>
              ) : (
                <span className="candidate-hint">click to rank</span>
              )}
            </button>
          )
        })}
      </div>

      {ranking.length > 0 && (
        <div className="ranking-summary">
          <div className="ranking-summary-label">Your ranking</div>
          <ol>
            {ranking.map(name => (
              <li key={name}>{name}</li>
            ))}
          </ol>
          {ranking.length < election.candidates.length && (
            <p className="ranking-note">
              You can rank all {election.candidates.length} options or just your top {ranking.length}.
              Unranked candidates are treated as equally least preferred.
            </p>
          )}
        </div>
      )}

      <div className="btn-row">
        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={ranking.length === 0}
        >
          Submit ballot
        </button>
        {ranking.length === 0 && (
          <span className="text-muted">Rank at least one candidate to vote.</span>
        )}
      </div>
    </div>
  )
}
