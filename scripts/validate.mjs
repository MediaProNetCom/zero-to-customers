#!/usr/bin/env node
// Checks every skill against the rules in CONTRIBUTING.md and writes catalog.json.
//   node scripts/validate.mjs            check, and fail when catalog.json is out of date
//   node scripts/validate.mjs --write    check and rewrite catalog.json
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const errors = [], catalog = []
const stages = JSON.parse(readFileSync('stages.json', 'utf8'))
const planned = new Map(stages.flatMap((s) => s.skills.map((k) => [k, s.id])))
const dirs = readdirSync('skills', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
const GUIDE = ['## What it does', '## When to use it', '## How to ask', '## What you get', '## Check it yourself']

export function frontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text)
  if (!m) return null
  const out = {}
  for (const line of m[1].split('\n')) { const k = /^([\w-]+):\s*(.*)$/.exec(line); if (k) out[k[1]] = k[2].replace(/^"(.*)"$/, '$1') }
  return { data: out, body: text.slice(m[0].length) }
}

for (const name of dirs) {
  const at = (m) => errors.push(`${name}: ${m}`)
  const dir = join('skills', name)
  const file = (f) => existsSync(join(dir, f)) ? readFileSync(join(dir, f), 'utf8') : (at(`${f} is missing`), '')
  const skill = file('SKILL.md'), guide = file('GUIDE.md'), evals = file('evals.json')
  if (!planned.has(name)) at('not in stages.json')
  const fm = frontmatter(skill)
  if (skill && !fm) at('SKILL.md has no frontmatter')
  if (fm) {
    const d = fm.data.description ?? ''
    if (fm.data.name !== name) at('name differs from the folder')
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) at('name must be lowercase words with hyphens')
    if (!d.startsWith('Use when')) at('description must start with "Use when"')
    if (d.length < 80 || d.length > 600) at(`description has ${d.length} characters (80 to 600)`)
    if (/^[^"].*: /.test(/^description:\s*(.*)$/m.exec(skill)[1])) at('put the description in double quotes, it holds ": "')
    const lines = fm.body.split('\n').length
    if (lines > 260) at(`SKILL.md has ${lines} lines (260 at most): move detail to references/`)
    if (!/^## Done when/m.test(fm.body)) at('SKILL.md needs "## Done when"')
  }
  for (const h of GUIDE) if (guide && !guide.includes(`${h}\n`)) at(`GUIDE.md needs "${h}"`)
  for (const [f, t] of [['SKILL.md', skill], ['GUIDE.md', guide]]) {
    if (/[\u2013\u2014]/.test(t)) at(`${f} has a long dash`)
    if (/\b(TODO|TBD|lorem ipsum)\b/i.test(t)) at(`${f} is not finished`)
    for (const m of t.matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)/g)) if (!existsSync(join(dir, m[1]))) at(`${f} links to ${m[1]}, which does not exist`)
    for (const m of t.matchAll(/`skill:([a-z0-9-]+)`/g)) if (!planned.has(m[1])) at(`${f} names an unknown skill: ${m[1]}`)
  }
  if (evals) try {
    const e = JSON.parse(evals)
    if (!Array.isArray(e) || e.length < 2 || e.some((x) => !x.prompt || !(x.expect?.length >= 3))) at('evals.json needs 2 or more cases, each with a prompt and 3 or more expectations')
  } catch { at('evals.json is not valid JSON') }
  if (fm && guide) catalog.push({ name, stage: planned.get(name), description: fm.data.description, title: /^# (.+)$/m.exec(guide)?.[1] ?? name, path: dirname(join(dir, 'SKILL.md')) })
}

const order = [...planned.keys()]
catalog.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))
const text = JSON.stringify({ stages: stages.map(({ id, name }) => ({ id, name })), skills: catalog }, null, 2) + '\n'
if (process.argv.includes('--write')) writeFileSync('catalog.json', text)
else if (!existsSync('catalog.json') || readFileSync('catalog.json', 'utf8') !== text) errors.push('catalog.json is out of date: run npm run catalog')
const open = order.filter((n) => !dirs.includes(n))
console.log(`${dirs.length} skills checked${open.length ? `, ${open.length} planned and not written: ${open.join(', ')}` : ''}`)
if (errors.length) { console.error(errors.map((e) => `- ${e}`).join('\n')); process.exitCode = 1 }
