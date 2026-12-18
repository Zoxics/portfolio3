import { useState, useEffect } from 'react'

function rand99() {
  return Math.floor(Math.random() * 99).toString().padStart(2, '0')
}

function randomCoord() {
  return `[${rand99()}, ${rand99()}]`
}

export default function CoordCounter({ cycling, locked, finalValue, glitch = false, className = '', style = {} }) {
  const [display, setDisplay] = useState(randomCoord())
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    if (locked) { setDisplay(finalValue); return }
    if (!cycling) return
    const id = setInterval(() => setDisplay(randomCoord()), 75)
    return () => clearInterval(id)
  }, [cycling, locked, finalValue])

  // Ambient glitch: every so often the locked value briefly re-scrambles.
  useEffect(() => {
    if (!locked || !glitch) return
    let wait, hold, tick
    const schedule = () => {
      wait = setTimeout(() => {
        if (document.hidden) { schedule(); return }
        setGlitching(true)
        tick = setInterval(() => setDisplay(randomCoord()), 60)
        hold = setTimeout(() => {
          clearInterval(tick)
          setDisplay(finalValue)
          setGlitching(false)
          schedule()
        }, 350 + Math.random() * 250)
      }, 7000 + Math.random() * 9000)
    }
    schedule()
    return () => {
      clearTimeout(wait); clearTimeout(hold); clearInterval(tick)
      setGlitching(false); setDisplay(finalValue)
    }
  }, [locked, glitch, finalValue])

  return (
    <span
      className={`coord-corner ${locked ? 'is-locked' : ''} ${glitching ? 'is-glitching' : ''} ${className}`}
      style={style}
      aria-hidden="true"
    >
      {display}
    </span>
  )
}
