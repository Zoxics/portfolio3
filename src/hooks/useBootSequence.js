import { useState, useEffect } from 'react'

// Phases:
// 0 → nothing
// 1 → grid lines start running across the screen
// 2 → coord counters start cycling
// 3 → coords lock + status bar appears
// 4 → hero fades in (scan beam sweeps)
// 5 → cards start scanning in
// 6 → done (ambient animations start)
//
// First visit of a session plays at full length. Repeat loads in the same
// session play a shorter version (add ?boot=full to force the full one).
// prefers-reduced-motion skips straight to the finished state.

const SEEN_KEY = 'boot-seen'

function readMode() {
  try {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const forceFull = new URLSearchParams(window.location.search).get('boot') === 'full'
    const seen = window.sessionStorage.getItem(SEEN_KEY) === '1'
    return { reduced, fast: seen && !forceFull }
  } catch {
    return { reduced: false, fast: false }
  }
}

export function useBootSequence() {
  const [phase, setPhase] = useState(0)
  const [{ reduced, fast }] = useState(readMode)
  const scale = fast ? 0.6 : 1

  useEffect(() => {
    try { window.sessionStorage.setItem(SEEN_KEY, '1') } catch { /* storage blocked */ }

    if (reduced) {
      setPhase(6)
      return
    }
    const timers = [
      setTimeout(() => setPhase(1), 80 * scale),
      setTimeout(() => setPhase(2), 350 * scale),
      setTimeout(() => setPhase(3), 1200 * scale),
      setTimeout(() => setPhase(4), 1350 * scale),
      setTimeout(() => setPhase(5), 1600 * scale),
      setTimeout(() => setPhase(6), (1600 + 4 * 220 + 600) * scale),
    ]
    return () => timers.forEach(clearTimeout)
  }, [reduced, scale])

  return {
    scale,
    reduced,
    gridVisible:   phase >= 1,
    coordsCycling: phase >= 2 && phase < 3,
    coordsLocked:  phase >= 3,
    statusVisible: phase >= 3,
    heroVisible:   phase >= 4,
    cardsActive:   phase >= 5,
    done:          phase >= 6,
    cardDelay: (i) => i * 220 * scale, // ms stagger per card
  }
}
