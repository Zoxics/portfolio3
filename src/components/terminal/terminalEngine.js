import { RESPONSES } from './terminalResponses.js'

// Lowercase, strip leading slashes, put exactly one back. '' means no input.
export function normalizeInput(raw) {
  const word = String(raw ?? '').trim().toLowerCase().replace(/^\/+/, '')
  return word ? `/${word}` : ''
}

// Exact match on a command or one of its aliases. Hidden commands match too.
export function findCommand(key, responses = RESPONSES) {
  return responses.find((r) => r.command === key || r.aliases.includes(key)) ?? null
}

export function editDistance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(
        prev[j] + 1,
        row[j - 1] + 1,
        prev[j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0),
      )
    }
    prev = row
  }
  return prev[b.length]
}

// Closest visible command or alias within `maxDistance` edits, else null.
export function nearMiss(key, responses = RESPONSES, maxDistance = 2) {
  const names = responses.filter((r) => !r.hidden).flatMap((r) => [r.command, ...r.aliases])
  let best = null
  let bestDistance = Infinity
  for (const name of names) {
    const d = editDistance(key, name)
    if (d < bestDistance) { best = name; bestDistance = d }
  }
  return bestDistance <= maxDistance ? best : null
}

// Suggestions while typing: needs "/" plus a letter. Never hidden commands.
export function autocomplete(value, responses = RESPONSES, limit = 6) {
  const v = String(value ?? '').trim().toLowerCase()
  if (!/^\/[a-z]/.test(v)) return []
  return responses
    .filter((r) => !r.hidden && r.command.startsWith(v) && r.command !== v)
    .slice(0, limit)
    .map((r) => r.command)
}

// What Tab completes to, or null so focus can move normally.
export function completeTab(value, responses = RESPONSES) {
  const v = normalizeInput(value)
  if (!v) return null
  const match = responses.find((r) => !r.hidden && r.command.startsWith(v) && r.command !== v)
  return match ? match.command : null
}

// Everything /commands prints, generated from the data.
export function buildCommandsList(responses = RESPONSES) {
  const listed = responses.filter((r) => !r.hidden && !r.unlisted)
  return {
    rows: listed
      .filter((r) => !r.group)
      .map((r) => ({ command: r.command, description: r.description })),
    groups: [1, 2]
      .map((g) => listed.filter((r) => r.group === g).map((r) => r.command))
      .filter((g) => g.length),
  }
}
