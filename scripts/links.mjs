#!/usr/bin/env node
// Opens every outside link in the skills once: node scripts/links.mjs
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
const at = new Map()
for (const f of readdirSync('skills', { recursive: true }).filter((f) => f.endsWith('.md')))
  for (const m of readFileSync(join('skills', f), 'utf8').matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) at.set(m[1], [...(at.get(m[1]) ?? []), f])
const urls = [...at.keys()].filter((u) => !/example\.(com|org)|\.example/.test(u))
let bad = 0
await Promise.all(Array.from({ length: 12 }, async () => {
  for (let u; (u = urls.pop());) {
    let s
    try { const r = await fetch(u, { signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } }); s = r.status; await r.body?.cancel() } catch (e) { s = e.cause?.code ?? e.name }
    if (s !== 200) { bad++; console.log(s, u, '<-', [...new Set(at.get(u))].join(', ')) }
  }
}))
console.log(`${at.size} links, ${bad} to open by hand`)
