// Run with: node --test src/components/terminal/terminalEngine.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { RESPONSES } from './terminalResponses.js'
import {
  normalizeInput, findCommand, nearMiss, autocomplete, completeTab, buildCommandsList,
} from './terminalEngine.js'

test('slash is optional and case is ignored', () => {
  for (const input of ['/about', 'about', 'ABOUT', '/About', '  //about  ']) {
    assert.equal(normalizeInput(input), '/about')
  }
  assert.equal(normalizeInput('/'), '')
  assert.equal(normalizeInput('   '), '')
})

test('aliases resolve to their command', () => {
  assert.equal(findCommand(normalizeInput('/whoami')).command, '/about')
  assert.equal(findCommand(normalizeInput('Bot')).command, '/discord-bot')
  assert.equal(findCommand(normalizeInput('/research')).command, '/quantum')
  assert.equal(findCommand(normalizeInput('/help')).command, '/commands')
})

test('near misses within 2 edits are suggested', () => {
  assert.equal(nearMiss('/projcts'), '/projects')
  assert.equal(nearMiss('/stak'), '/stack')
  assert.equal(nearMiss('/comands'), '/commands')
  assert.equal(nearMiss('/benr'), '/beer')
})

test('unknown input has no suggestion', () => {
  assert.equal(nearMiss('/xyzzy'), null)
  assert.equal(nearMiss('/guitar'), null)
  assert.equal(findCommand('/guitar'), null)
  assert.equal(findCommand('/sti'), null)
})

test('hidden commands work but are never listed, completed or suggested', () => {
  assert.ok(findCommand('/sudo'))
  const { rows, groups } = buildCommandsList()
  const listed = [...rows.map((r) => r.command), ...groups.flat()]
  assert.ok(!listed.includes('/sudo'))
  assert.ok(!listed.includes('/commands'))
  assert.deepEqual(autocomplete('/su'), [])
  assert.equal(completeTab('/su'), null)
  assert.equal(nearMiss('/sudoo'), null)
})

test('/commands lists every visible command from the data', () => {
  const { rows, groups } = buildCommandsList()
  assert.deepEqual(rows.map((r) => r.command), [
    '/about', '/projects', '/beer-retriever', '/quantum', '/discord-bot', '/stack', '/school', '/hire',
  ])
  assert.deepEqual(groups, [['/resume', '/github', '/linkedin'], ['/contact', '/clear']])
  assert.ok(rows.every((r) => r.description))
})

test('autocomplete needs a slash and a letter', () => {
  assert.deepEqual(autocomplete('/'), [])
  assert.deepEqual(autocomplete(''), [])
  assert.deepEqual(autocomplete('abo'), [])
  assert.deepEqual(autocomplete('/ab'), ['/about'])
  assert.deepEqual(autocomplete('/co'), ['/contact', '/commands'])
  assert.deepEqual(autocomplete('/about'), [])
})

test('tab completes, and does nothing on empty input', () => {
  assert.equal(completeTab('/ab'), '/about')
  assert.equal(completeTab('abo'), '/about')
  assert.equal(completeTab(''), null)
  assert.equal(completeTab('/'), null)
  assert.equal(completeTab('/zzz'), null)
})

test('every next command resolves and no unsupplied commands exist', () => {
  for (const r of RESPONSES) {
    for (const n of r.next) assert.ok(findCommand(n), `${r.command} -> ${n}`)
  }
  assert.ok(!RESPONSES.some((r) => ['/guitar', '/sti'].includes(r.command)))
})
