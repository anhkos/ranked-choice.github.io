import { useState } from 'react'
import CreateElection from './pages/CreateElection.jsx'
import Vote from './pages/Vote.jsx'
import Results from './pages/Results.jsx'

export default function App() {
  const [view, setView] = useState('create')
  const [election, setElection] = useState(null)
  const [ballots, setBallots] = useState([])

  const handleElectionCreated = (newElection) => {
    setElection(newElection)
    setBallots([])
    setView('vote')
  }

  const handleVoteSubmit = (ballot) => {
    setBallots(prev => [...prev, ballot])
  }

  const handleReset = () => {
    setElection(null)
    setBallots([])
    setView('create')
  }

  return (
    <div className="app">
      <header className="site-header">
        <div className="container">
          <span className="site-title"><strong>Ranked Choice</strong> Voting</span>
          {election && (
            <span className="header-election-name">{election.title}</span>
          )}
        </div>
      </header>

      <main className="container">
        {view === 'create' && (
          <CreateElection onCreated={handleElectionCreated} />
        )}
        {view === 'vote' && (
          <Vote
            election={election}
            ballotCount={ballots.length}
            onSubmit={handleVoteSubmit}
            onResults={() => setView('results')}
          />
        )}
        {view === 'results' && (
          <Results
            election={election}
            ballots={ballots}
            onBack={() => setView('vote')}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  )
}
