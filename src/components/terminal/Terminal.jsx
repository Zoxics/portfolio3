import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import {
  RESPONSES, START_NEXT, UNKNOWN_TEXT, COMMANDS_FOOTER,
} from './terminalResponses.js'
import {
  normalizeInput, findCommand, nearMiss, autocomplete, completeTab, buildCommandsList,
} from './terminalEngine.js'

const COMMANDS_LIST = buildCommandsList(RESPONSES)
const COMMANDS_TEXT =
  'Commands: ' +
  [...COMMANDS_LIST.rows.map((r) => r.command), ...COMMANDS_LIST.groups.flat()].join(', ') +
  `. ${COMMANDS_FOOTER}`

const answerText = (r) =>
  [...r.lines, r.link?.label, r.card ? 'View project card' : null].filter(Boolean).join(' ')

function scrollToId(id, reduced) {
  document.getElementById(id)?.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'start',
  })
}

function CmdButton({ command, onRun }) {
  return (
    <button type="button" className="cmd" onClick={() => onRun(command)}>
      {command}
    </button>
  )
}

function CommandsList({ onRun }) {
  return (
    <>
      <div className="list">
        {COMMANDS_LIST.rows.map((row) => (
          <FragmentRow key={row.command} row={row} onRun={onRun} />
        ))}
        {COMMANDS_LIST.groups.map((group, i) => (
          <span key={i} className="wide">
            {group.map((c) => <CmdButton key={c} command={c} onRun={onRun} />)}
          </span>
        ))}
      </div>
      <p>{COMMANDS_FOOTER}</p>
    </>
  )
}

function FragmentRow({ row, onRun }) {
  return (
    <>
      <CmdButton command={row.command} onRun={onRun} />
      <span className="list__desc">{row.description}</span>
    </>
  )
}

function Entry({ entry, shown, onRun, onCard }) {
  const r = entry.response
  let body
  if (entry.type === 'commands') {
    body = <CommandsList onRun={onRun} />
  } else if (entry.type === 'unknown') {
    body = entry.suggestion ? (
      <p>Did you mean <CmdButton command={entry.suggestion} onRun={onRun} />?</p>
    ) : (
      <p>I don&apos;t have an answer for that yet. Try <CmdButton command="/commands" onRun={onRun} />.</p>
    )
  } else {
    let remaining = shown
    body = (
      <>
        {r.lines.map((line, i) => {
          const part = line.slice(0, Math.max(0, remaining))
          remaining -= line.length
          return <p key={i}>{part}</p>
        })}
        {r.link && (
          <p>
            <a href={r.link.href} target="_blank" rel="noopener noreferrer">{r.link.label}</a>
          </p>
        )}
        {r.card && (
          <p>
            <button type="button" className="cmd" onClick={() => onCard(r.card)}>
              View project card
            </button>
          </p>
        )}
      </>
    )
  }
  return (
    <>
      <p className="echo">{entry.raw}</p>
      <div className="out">{body}</div>
    </>
  )
}

export default function Terminal() {
  const desktop = useMediaQuery('(min-width: 768px)')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const desktopRef = useRef(desktop)
  const reducedRef = useRef(reduced)
  desktopRef.current = desktop
  reducedRef.current = reduced

  // Initial state is computed once (lazy), so StrictMode cannot run /commands twice.
  const [entries, setEntries] = useState(() =>
    desktop ? [{ id: 0, raw: '/commands', type: 'commands' }] : [],
  )
  const [next, setNext] = useState(() => (desktop ? [] : START_NEXT))
  const [typing, setTyping] = useState(null) // { id, total }
  const [progress, setProgress] = useState(0)
  const [live, setLive] = useState({ n: 0, text: '' })
  const [value, setValue] = useState('')
  const [sugOpen, setSugOpen] = useState(true)

  const outRef = useRef(null)
  const inputRef = useRef(null)
  const lastRef = useRef(null)
  const typingRef = useRef(null)
  const nextId = useRef(1)
  const history = useRef([])
  const at = useRef(0)

  const announce = useCallback((text) => setLive((l) => ({ n: l.n + 1, text })), [])

  // Complete the current typing animation immediately and announce the answer.
  const finish = useCallback(() => {
    const t = typingRef.current
    if (!t) return
    typingRef.current = null
    setTyping(null)
    setProgress(t.total)
    announce(t.text)
  }, [announce])

  // Typing effect: whole answer in under half a second.
  useEffect(() => {
    if (!typing) return undefined
    let raf
    let t0
    const duration = Math.min(450, typing.total * 6)
    const step = (t) => {
      t0 ??= t
      const n = Math.floor(((t - t0) / duration) * typing.total)
      if (n >= typing.total) return finish()
      setProgress(n)
      raf = requestAnimationFrame(step)
      return undefined
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [typing, finish])

  // Keep the typed command in view when the answer is taller than the panel.
  // Only the output element scrolls, never the page.
  useLayoutEffect(() => {
    const out = outRef.current
    const last = lastRef.current
    if (!out) return
    if (!last) { out.scrollTop = 0; return }
    out.scrollTop = last.offsetHeight > out.clientHeight - 20 ? last.offsetTop - 8 : out.scrollHeight
  }, [entries, progress])

  const run = (raw) => {
    finish()
    const key = normalizeInput(raw)
    if (!key) return
    const r = findCommand(key)

    if (r?.action === 'clear') {
      setEntries([])
      setNext(START_NEXT)
      announce('')
      return
    }

    const id = nextId.current++
    const echo = raw.trim()
    let entry
    let buttons
    let text
    let total = 0
    if (!r) {
      const suggestion = nearMiss(key)
      entry = { id, raw: echo, type: 'unknown', suggestion }
      buttons = [...new Set([suggestion || '/about', '/projects', '/commands'])]
      text = suggestion ? `Did you mean ${suggestion}?` : UNKNOWN_TEXT
    } else if (r.command === '/commands') {
      entry = { id, raw: echo, type: 'commands' }
      buttons = []
      text = COMMANDS_TEXT
    } else {
      entry = { id, raw: echo, type: 'answer', response: r }
      buttons = [...new Set([...r.next, '/commands'])]
      text = answerText(r)
      total = r.lines.join('').length
    }

    setEntries((e) => [...e, entry])
    setNext(buttons)
    if (total && !reducedRef.current) {
      typingRef.current = { id, total, text }
      setTyping({ id, total })
      setProgress(0)
    } else {
      announce(text)
    }
    if (r?.action === 'contact') scrollToId('contact', reducedRef.current)
  }

  const suggestions = sugOpen ? autocomplete(value) : []

  const onKeyDown = (e) => {
    finish()
    if (e.key === 'Tab' && !e.shiftKey && value) {
      const completed = completeTab(value)
      if (completed) {
        e.preventDefault()
        setValue(completed)
        setSugOpen(true)
      }
    } else if (e.key === 'Escape') {
      setSugOpen(false)
    } else if (e.key === 'ArrowUp' && at.current > 0) {
      e.preventDefault()
      setValue(history.current[--at.current])
    } else if (e.key === 'ArrowDown' && at.current < history.current.length) {
      e.preventDefault()
      setValue(history.current[++at.current] ?? '')
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const v = value
    if (v.trim()) {
      history.current.push(v)
      at.current = history.current.length
    }
    setValue('')
    setSugOpen(true)
    run(v)
  }

  const onOutputClick = (e) => {
    finish()
    if (
      desktopRef.current &&
      !e.target.closest('a,button') &&
      !String(window.getSelection())
    ) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }

  return (
    <section className="term" aria-label="Terminal">
      <div className="t-head">
        <span>TERMINAL</span>
        <span>PREWRITTEN</span>
      </div>

      <div
        className="t-out"
        ref={outRef}
        tabIndex={0}
        aria-label="Terminal output"
        onClick={onOutputClick}
      >
        <div className="hello">
          <p><b>JACK_NARGI // TERMINAL</b></p>
          <p>Type /commands to see what you can ask.</p>
        </div>
        {entries.map((entry, i) => {
          const animating = typing?.id === entry.id
          return (
            <div
              key={entry.id}
              className="entry"
              ref={i === entries.length - 1 ? lastRef : undefined}
              aria-hidden={animating || undefined}
            >
              <Entry
                entry={entry}
                shown={animating ? progress : Infinity}
                onRun={run}
                onCard={(slug) => scrollToId(slug, reducedRef.current)}
              />
            </div>
          )
        })}
      </div>

      {/* Finished answers, announced once and complete. */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {live.text}{live.n % 2 ? '​' : ''}
      </div>

      <div className="t-next" hidden={!next.length}>
        {next.map((c) => (
          <button key={c} type="button" onClick={() => run(c)}>{c}</button>
        ))}
      </div>

      <form className="t-in" onSubmit={onSubmit}>
        {suggestions.length > 0 && (
          <div className="t-sug">
            {suggestions.map((c) => (
              <button
                key={c}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => { setValue(''); setSugOpen(true); run(c); inputRef.current?.focus({ preventScroll: true }) }}
              >
                {c}
              </button>
            ))}
          </div>
        )}
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => { setValue(e.target.value); setSugOpen(true) }}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          placeholder="Type a command"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
          maxLength={80}
        />
      </form>
    </section>
  )
}
