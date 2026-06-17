import { useMemo } from 'react'
import { runRCV } from '../lib/rcv.js'

export default function Results({ election, ballots, onBack, onReset }) {
  const results = useMemo(
    () => runRCV(ballots, election.candidates),
    [ballots, election.candidates]
  )

  const totalRounds = results.rounds.length
  const winningRound = results.rounds.find(r => r.winner)
  const winningVotes = winningRound?.tallies[results.winner] ?? 0
  const winningPct = winningRound?.total > 0
    ? ((winningVotes / winningRound.total) * 100).toFixed(1)
    : '0.0'

  return (
    <div>
      <div className="winner-banner">
        <div className="winner-label">Winner</div>
        <div className="winner-name">{results.winner}</div>
        <div className="winner-subtitle">
          {winningVotes} of {winningRound?.total} active votes ({winningPct}%) in round {totalRounds}
        </div>
      </div>

      <p className="text-muted mb-3">
        {ballots.length} {ballots.length === 1 ? 'ballot' : 'ballots'} cast
        &nbsp;&middot;&nbsp;
        {totalRounds} {totalRounds === 1 ? 'round' : 'rounds'}
        &nbsp;&middot;&nbsp;
        {election.candidates.length} candidates
      </p>

      <h2 className="mb-2">Round-by-round breakdown</h2>
      <p className="text-muted mb-3">
        Each round counts first-choice votes from remaining candidates.
        The candidate with the fewest votes is eliminated and their ballots
        are redistributed to each voter&apos;s next ranked choice.
      </p>

      {results.rounds.map((round) => (
        <div key={round.round} className="round-block">
          <div className="round-header">
            <span className="round-number">Round {round.round}</span>
            {round.winner && <span className="badge badge-green">Majority reached</span>}
            {round.eliminated && (
              <span className="badge badge-red">Eliminated: {round.eliminated}</span>
            )}
          </div>

          <table>
            <thead>
              <tr>
                <th>Candidate</th>
                <th className="text-right" style={{ width: '6rem' }}>Votes</th>
                <th style={{ width: '5rem' }}>Share</th>
                <th style={{ width: '40%' }}>Distribution</th>
                <th style={{ width: '7rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(round.tallies)
                .sort((a, b) => b[1] - a[1])
                .map(([name, votes]) => {
                  const pct = round.total > 0 ? (votes / round.total) * 100 : 0
                  const isWinner = name === round.winner
                  const isEliminated = name === round.eliminated
                  return (
                    <tr
                      key={name}
                      className={isWinner ? 'row-winner' : isEliminated ? 'row-eliminated' : ''}
                    >
                      <td><strong>{name}</strong></td>
                      <td className="text-right">{votes}</td>
                      <td>{pct.toFixed(1)}%</td>
                      <td>
                        <div className="vote-bar-cell">
                          <div
                            className="vote-bar"
                            style={{ width: `${Math.max(pct, 1)}%` }}
                          />
                        </div>
                      </td>
                      <td>
                        {isWinner && <span className="badge badge-green">Winner</span>}
                        {isEliminated && <span className="badge badge-red">Eliminated</span>}
                      </td>
                    </tr>
                  )
                })}
            </tbody>
          </table>
        </div>
      ))}

      <hr />

      <div className="btn-row">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to voting
        </button>
        <button className="btn btn-primary" onClick={onReset}>
          New election
        </button>
      </div>
    </div>
  )
}
