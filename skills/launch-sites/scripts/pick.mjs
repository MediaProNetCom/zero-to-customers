#!/usr/bin/env node
// Picks launch sites from data/sites.json, and can look whether their submit pages still answer.
//   node pick.mjs [--kind launch,startup] [--followed] [--no-badge] [--no-account] [--language English] [--limit 20] [--verify] [--json]
// --verify opens each picked submit page once with a normal GET. It never fills in or sends a form.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const load = () => JSON.parse(readFileSync(new URL('../data/sites.json', import.meta.url), 'utf8'))
const RANK = { high: 0, medium: 1, low: 2 }

export function pick(sites, o = {}) {
  return sites.filter((s) => (!o.kind || o.kind.includes(s.kind))
    && (!o.followed || s.link === 'dofollow')
    // "Badge" and "Link back" both ask for something on the user's own site.
    && (!o.noBadge || !/badge|link back/i.test(s.condition ?? ''))
    && (!o.noAccount || !s.account)
    && (!o.language || (s.language ?? 'English').toLowerCase() === o.language.toLowerCase()))
    .sort((a, b) => RANK[a.strength] - RANK[b.strength] || a.name.localeCompare(b.name)).slice(0, o.limit ?? 20)
}

export async function verify(site) {
  try {
    const r = await fetch(site.submit, { signal: AbortSignal.timeout(12000), headers: { 'user-agent': 'zero-to-customers-launch-sites/1.0' } })
    await r.body?.cancel()
    // 401, 403 and 429 are often bot protection: a person may still get in.
    return r.ok ? 'answers' : [401, 403, 429].includes(r.status) ? 'open it by hand' : `gone? (${r.status})`
  } catch { return 'no answer' }
}

async function main(args) {
  const val = (n) => { const i = args.indexOf(n); return i < 0 ? undefined : args[i + 1] }
  const { sites, checkedAt } = load()
  const kinds = [...new Set(sites.map((s) => s.kind))]
  const kind = val('--kind')?.split(','), limit = +(val('--limit') ?? 20)
  if (args.includes('--help') || kind?.some((k) => !kinds.includes(k)) || !(limit > 0)) { console.error(`Kinds: ${kinds.join(', ')}. Options are at the top of this file.`); return 2 }
  const rows = pick(sites, { kind, limit, followed: args.includes('--followed'), noBadge: args.includes('--no-badge'), noAccount: args.includes('--no-account'), language: val('--language') })
  if (args.includes('--verify')) for (let i = 0; i < rows.length; i += 8) await Promise.all(rows.slice(i, i + 8).map(async (r) => { r.now = await verify(r) }))
  if (args.includes('--json')) { console.log(JSON.stringify({ checkedAt, sites: rows }, null, 2)); return 0 }
  const days = Math.floor((Date.now() - Date.parse(checkedAt)) / 864e5)
  console.log(`${rows.length} of ${sites.length} sites. List checked ${checkedAt}${days > 45 ? ` (${days} days ago: check each row again)` : ''}\n`)
  for (const r of rows) console.log(`${r.name}${r.ours ? ' (run by the makers of this skill)' : ''}\n  ${r.submit}\n  ${r.kind}, ${r.strength} strength, ${r.link}${r.condition ? `, ${r.condition}` : ''}${r.account ? ', account needed' : ''}${r.now ? `  -> ${r.now}` : ''}`)
  return 0
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2))
