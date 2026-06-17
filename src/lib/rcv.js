/**
 * Runs instant-runoff ranked choice voting.
 *
 * @param {string[][]} ballots - Each ballot is an ordered array of candidate names (1st choice first)
 * @param {string[]} candidates - Full list of candidates
 * @returns {{ winner: string, rounds: Round[] }}
 *
 * @typedef {{ round: number, tallies: Record<string, number>, total: number, eliminated: string|null, winner: string|null }} Round
 */
export function runRCV(ballots, candidates) {
  const rounds = []
  let active = [...candidates]

  while (active.length > 1) {
    const tallies = Object.fromEntries(active.map(c => [c, 0]))
    let counted = 0

    for (const ballot of ballots) {
      const top = ballot.find(c => active.includes(c))
      if (top) {
        tallies[top]++
        counted++
      }
    }

    const winner = active.find(c => tallies[c] > counted / 2)

    if (winner) {
      rounds.push({ round: rounds.length + 1, tallies: { ...tallies }, total: counted, eliminated: null, winner })
      return { winner, rounds }
    }

    // Eliminate the candidate with fewest votes (first alphabetically on tie)
    const minVotes = Math.min(...active.map(c => tallies[c]))
    const tied = active.filter(c => tallies[c] === minVotes).sort()
    const eliminated = tied[0]

    rounds.push({ round: rounds.length + 1, tallies: { ...tallies }, total: counted, eliminated, winner: null })
    active = active.filter(c => c !== eliminated)
  }

  // Only one candidate remains
  const lastCounted = ballots.filter(b => b.find(c => c === active[0])).length
  rounds.push({
    round: rounds.length + 1,
    tallies: { [active[0]]: lastCounted },
    total: lastCounted,
    eliminated: null,
    winner: active[0],
  })
  return { winner: active[0], rounds }
}
