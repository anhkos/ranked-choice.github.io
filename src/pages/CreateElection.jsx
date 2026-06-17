import { useState, useRef } from 'react'

export default function CreateElection({ onCreated }) {
  const [title, setTitle] = useState('')
  const [input, setInput] = useState('')
  const [candidates, setCandidates] = useState([])
  const inputRef = useRef(null)

  const addCandidate = () => {
    const name = input.trim()
    if (!name || candidates.includes(name)) return
    setCandidates(prev => [...prev, name])
    setInput('')
    inputRef.current?.focus()
  }

  const removeCandidate = (name) => {
    setCandidates(prev => prev.filter(c => c !== name))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addCandidate()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || candidates.length < 2) return
    onCreated({ id: Date.now().toString(), title: title.trim(), candidates })
  }

  const canSubmit = title.trim().length > 0 && candidates.length >= 2

  return (
    <div>
      <div className="page-section">
        <h1>Create an election</h1>
        <p className="text-muted mt-1">
          Define your question and candidates. Voters will rank them in order of preference.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="election-title">Election question or title</label>
          <span className="field-hint">Be specific — voters will see this at the top of their ballot.</span>
          <input
            id="election-title"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g. Which project should we prioritize this quarter?"
            autoFocus
          />
        </div>

        <div className="form-group">
          <label htmlFor="candidate-input">Add candidates or options</label>
          <span className="field-hint">Press Enter or click Add after each one.</span>
          <div className="add-candidate-row">
            <input
              id="candidate-input"
              type="text"
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Candidate or option name"
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={addCandidate}
              disabled={!input.trim() || candidates.includes(input.trim())}
            >
              Add
            </button>
          </div>
          {input.trim() && candidates.includes(input.trim()) && (
            <p className="text-muted mt-1">That candidate is already on the list.</p>
          )}
        </div>

        {candidates.length > 0 && (
          <div className="form-group">
            <div className="section-label">Candidates — {candidates.length}</div>
            <div>
              {candidates.map((name, i) => (
                <div key={name} className="candidate-item">
                  <span>
                    <span className="candidate-item-num">{i + 1}.</span>
                    <span className="candidate-item-name">{name}</span>
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => removeCandidate(name)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="btn-row">
          <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
            Start election →
          </button>
          {candidates.length < 2 && candidates.length > 0 && (
            <span className="text-muted">Add at least one more candidate.</span>
          )}
          {candidates.length === 0 && title.trim() && (
            <span className="text-muted">Add at least 2 candidates.</span>
          )}
        </div>
      </form>
    </div>
  )
}
