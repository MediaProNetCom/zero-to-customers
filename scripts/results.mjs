#!/usr/bin/env node
// Joins the files written by eval.mjs into results.json: node scripts/results.mjs work/*.json
// Later files win. Only the share of met expectations is kept, never the answers.
import { readFileSync, writeFileSync } from 'node:fs'
const best = {}
for (const f of process.argv.slice(2)) {
  const rows = JSON.parse(readFileSync(f, 'utf8'))
  if (!Array.isArray(rows)) continue
  for (const name of new Set(rows.map((r) => r.name))) {
    const share = (arm) => { const m = rows.filter((r) => r.name === name && r.arm === arm && r.met).flatMap((r) => r.met); return { pct: Math.round((100 * m.filter(Boolean).length) / m.length), n: m.length } }
    const a = share('without'), b = share('with')
    best[name] = { without: a.pct, with: b.pct, checks: a.n + b.n }
  }
}
const names = JSON.parse(readFileSync('stages.json', 'utf8')).flatMap((s) => s.skills)
const missing = names.filter((n) => !best[n])
writeFileSync('results.json', JSON.stringify({ measured: new Date().toISOString().slice(0, 10), skills: Object.fromEntries(names.filter((n) => best[n]).map((n) => [n, best[n]])) }, null, 1) + '\n')
const avg = (k) => Math.round(Object.values(best).reduce((s, x) => s + x[k], 0) / Object.keys(best).length)
console.log(`${Object.keys(best).length} skills, average ${avg('without')}% without and ${avg('with')}% with${missing.length ? `; no result: ${missing.join(', ')}` : ''}`)
