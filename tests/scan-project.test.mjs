import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { print, scan } from '../skills/start/scripts/scan-project.mjs'

function project(files, run, git = false) {
  const d = mkdtempSync(join(tmpdir(), 'ztc-'))
  try {
    for (const [p, c] of Object.entries(files)) { mkdirSync(dirname(join(d, p)), { recursive: true }); writeFileSync(join(d, p), c) }
    if (git) { execFileSync('git', ['-C', d, 'init', '-q']); execFileSync('git', ['-C', d, 'add', '-A', '-f']) }
    run(scan(d))
  } finally { rmSync(d, { recursive: true, force: true }) }
}
const state = (r) => Object.fromEntries(r.items.map((i) => [i.id, i.state]))

test('an empty folder starts with the idea', () => project({}, (r) => assert.equal(state(r).plan, 'missing')))
test('a shop without the basics', () => project({
  'package.json': JSON.stringify({ dependencies: { next: '1', stripe: '1', pg: '1' } }), 'app/a.tsx': '', 'app/b.tsx': '', 'app/c.tsx': '', '.env': 'KEY=do-not-print\n',
}, (r) => {
  const s = state(r)
  assert.ok(r.stack.includes('Next.js'))
  for (const id of ['env-in-git', 'tests', 'ci', 'migrations', 'monitoring', 'privacy']) assert.equal(s[id], 'missing', id)
  assert.equal(s.payments, 'check')
  assert.ok(!print(r).includes('do-not-print'))
}, true))
test('an example env file is fine, and Python is recognised', () => project({
  '.env.example': 'KEY=', 'requirements.txt': 'Django==5\nsentry-sdk\npytest\n', 'app/a.py': '', 'app/b.py': '', 'tests/test_a.py': '', 'app/migrations/1.py': '', 'README.md': '',
}, (r) => {
  const s = state(r)
  assert.ok(r.stack.includes('Django'))
  assert.equal(s['env-in-git'], undefined)
  for (const id of ['tests', 'migrations', 'monitoring', 'readme']) assert.equal(s[id], 'ok', id)
}, true))
