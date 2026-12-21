import { useState, useEffect } from 'react'

const H_LINES = [14, 26, 38, 50, 62, 74, 86]
const V_LINES = [12, 25, 38, 51, 64, 77, 90]

// Boot: orange heads run along each line. Durations scale with `scale`
// (1 = first visit, shorter on repeat visits).
const RUN_MS = 1000
const H_STAGGER = 45
const V_START = 250
const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)'

// Intersections that quietly ping once boot finishes: [hIndex, vIndex]
const PINGS = [[1, 1], [3, 5], [5, 2], [2, 6], [6, 4]]

const isPhone = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches

// Ambient: an occasional orange dash travels along one random grid line.
function Signal() {
  const [sig, setSig] = useState(null)

  useEffect(() => {
    let t
    const next = () => {
      const [min, max] = isPhone() ? [9000, 14000] : [6000, 10000]
      t = setTimeout(() => {
        if (!document.hidden) {
          const horizontal = Math.random() < 0.5
          const set = horizontal ? H_LINES : V_LINES
          setSig({
            k: Date.now(),
            horizontal,
            pos: set[Math.floor(Math.random() * set.length)],
          })
        }
        next()
      }, min + Math.random() * (max - min))
    }
    next()
    return () => clearTimeout(t)
  }, [])

  if (!sig) return null
  const p = `${sig.pos}%`
  return (
    <line
      key={sig.k}
      className="signal"
      pathLength="100"
      x1={sig.horizontal ? '0%' : p} y1={sig.horizontal ? p : '0%'}
      x2={sig.horizontal ? '100%' : p} y2={sig.horizontal ? p : '100%'}
    />
  )
}

export default function Grid({ visible, scale = 1, reduced = false, beam = false, ambient = false }) {
  const [sketched, setSketched] = useState(false)

  useEffect(() => {
    if (!visible) return
    const id = setTimeout(() => setSketched(true), 30)
    return () => clearTimeout(id)
  }, [visible])

  const run = RUN_MS * scale
  const hDelay = (i) => i * H_STAGGER * scale
  const vDelay = (i) => (V_START + i * H_STAGGER) * scale
  const animate = !reduced
  const booting = animate && visible && !ambient
  const draw = (delay) =>
    animate ? `stroke-dashoffset ${run}ms ${EASE} ${delay}ms` : 'none'

  return (
    <div
      className="grid-overlay"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.3s ease' }}
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      >
        <defs>
          <pattern id="fine-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(255,255,255,0.018)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect
          width="100%" height="100%"
          fill="url(#fine-grid)"
          style={{ opacity: sketched ? 1 : 0, transition: 'opacity 0.6s ease 0.35s' }}
        />
        {H_LINES.map((y, i) => (
          <line
            key={`h${i}`}
            x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`}
            pathLength="100"
            stroke="rgba(255,255,255,0.055)"
            strokeWidth="0.6"
            strokeDasharray="100"
            strokeDashoffset={sketched || reduced ? 0 : 100}
            style={{ transition: draw(hDelay(i)) }}
          />
        ))}
        {V_LINES.map((x, i) => (
          <line
            key={`v${i}`}
            x1={`${x}%`} y1="0%" x2={`${x}%`} y2="100%"
            pathLength="100"
            stroke="rgba(255,255,255,0.038)"
            strokeWidth="0.5"
            strokeDasharray="100"
            strokeDashoffset={sketched || reduced ? 0 : 100}
            style={{ transition: draw(vDelay(i)) }}
          />
        ))}

        {/* Boot: orange heads leading each line across the screen */}
        {booting && H_LINES.map((y, i) => (
          <line
            key={`hh${i}`} className="grid-head" pathLength="100"
            x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`}
            style={{ '--d': `${run}ms`, '--delay': `${hDelay(i) + 30}ms` }}
          />
        ))}
        {booting && V_LINES.map((x, i) => (
          <line
            key={`vh${i}`} className="grid-head" pathLength="100"
            x1={`${x}%`} y1="0%" x2={`${x}%`} y2="100%"
            style={{ '--d': `${run}ms`, '--delay': `${vDelay(i) + 30}ms` }}
          />
        ))}

        {animate && ambient && <Signal />}
      </svg>

      {/* Boot: flash where a horizontal and vertical line cross */}
      {booting && H_LINES.map((y, i) => V_LINES.map((x, j) => {
        const tH = hDelay(i) + run * (x / 100)
        const tV = vDelay(j) + run * (y / 100)
        return (
          <span
            key={`f${i}-${j}`} className="grid-flash"
            style={{ top: `${y}%`, left: `${x}%`, '--delay': `${Math.max(tH, tV) + 30}ms` }}
          />
        )
      }))}

      {/* Boot: one scan beam sweeps down as the hero fades in */}
      {booting && beam && <div className="boot-beam" style={{ '--d': `${900 * scale}ms` }} />}

      {/* Ambient: slow beam + a few quietly pulsing nodes */}
      {animate && ambient && (
        <div className="ambient">
          <div className="ambient-beam" />
          {PINGS.map(([i, j], k) => (
            <span
              key={`p${k}`}
              className={`node-ping${k >= 3 ? ' node-ping--extra' : ''}`}
              style={{
                top: `${H_LINES[i]}%`, left: `${V_LINES[j]}%`,
                '--p': `${6 + k * 1.3}s`, '--p2': `${9 + k * 1.7}s`, '--dl': `${k * 1.9}s`,
              }}
            >
              <span className="node-ping__dot" />
              <span className="node-ping__ring" />
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
