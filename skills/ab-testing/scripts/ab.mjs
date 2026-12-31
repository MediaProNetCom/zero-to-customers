#!/usr/bin/env node
// Plan and read a simple 50/50 test on a yes/no result (signed up, paid). Works offline.
//   node ab.mjs plan --base 3 --to 4 --weekly 1500      rates in percent, weekly = people who reach the changed page
//   node ab.mjs read --a 5300,159 --b 5310,214          people,conversions for each version
//   node ab.mjs peek --base 3 --people 5300 --looks 14  how often two EQUAL versions get a false "winner"
// Two-sided 5 % error, 80 % power, normal approximation.
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const Z95 = 1.959964, Z80 = 0.841621

export const perArm = (p1, p2) => Math.ceil(((Z95 + Z80) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2))) / (p2 - p1) ** 2)

// Two-sided p-value of a normal z (Abramowitz and Stegun 7.1.26, error below 0.0000002).
export function pValue(z) {
  const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x)
  return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x)
}

export function read(na, ca, nb, cb) {
  const pa = ca / na, pb = cb / nb, pool = (ca + cb) / (na + nb), diff = pb - pa
  const se = Math.sqrt((pa * (1 - pa)) / na + (pb * (1 - pb)) / nb)
  const z = diff / Math.sqrt(pool * (1 - pool) * (1 / na + 1 / nb))
  return { pa, pb, diff, low: diff - Z95 * se, high: diff + Z95 * se, p: pValue(z), splitP: pValue((na - nb) / Math.sqrt(na + nb)) }
}

export function peek(base, people, looks, runs = 2000) {
  let seed = 12345, once = 0, end = 0
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const step = Math.floor(people / looks)
  for (let r = 0; r < runs; r++) {
    let a = 0, b = 0, hit = false, last = false
    for (let l = 1; l <= looks; l++) {
      for (let i = 0; i < step; i++) { a += rnd() < base; b += rnd() < base }
      last = a + b > 0 && read(step * l, a, step * l, b).p < 0.05
      hit ||= last
    }
    once += hit; end += last
  }
  return { any: once / runs, end: end / runs }
}

function main([cmd, ...rest]) {
  const o = {}
  for (let i = 0; i < rest.length; i += 2) o[rest[i].replace(/^--/, '')] = rest[i + 1]
  const bad = (m) => { console.error(m); return 2 }
  const pct = (x) => `${(x * 100).toFixed(2)} %`
  if (cmd === 'plan') {
    const p1 = o.base / 100, p2 = o.to / 100, w = Number(o.weekly)
    if (!(p1 > 0 && p1 < 1 && p2 > 0 && p2 < 1 && p1 !== p2)) return bad('Give --base and --to as two different percentages, such as --base 3 --to 4')
    const n = perArm(p1, p2)
    console.log(`From ${pct(p1)} to ${pct(p2)}: ${n} people per version, ${2 * n} in total`)
    if (w > 0) console.log(`At ${w} people a week: ${(2 * n / w).toFixed(1)} weeks. Plan ${Math.max(2, Math.ceil(2 * n / w))} full weeks`)
    return 0
  }
  if (cmd === 'read') {
    const [na, ca] = (o.a ?? '').split(',').map(Number), [nb, cb] = (o.b ?? '').split(',').map(Number)
    if (!(na > 0 && nb > 0 && ca >= 0 && cb >= 0 && ca <= na && cb <= nb)) return bad('Give --a people,conversions --b people,conversions')
    const r = read(na, ca, nb, cb)
    if (r.splitP < 0.001) { console.log(`SPLIT IS BROKEN: ${na} and ${nb} people are too different for a 50/50 split. Find the cause first; the result is worth nothing`); return 1 }
    if (Math.min(ca, cb, na - ca, nb - cb) < 10) console.log('TOO FEW: fewer than 10 in one cell, the numbers below are not reliable.')
    if (ca + cb === 0) return 0
    console.log(`A ${pct(r.pa)}   B ${pct(r.pb)}   difference ${(r.diff * 100).toFixed(2)} points`)
    console.log(`Likely range of the difference: ${(r.low * 100).toFixed(2)} to ${(r.high * 100).toFixed(2)} points   p = ${r.p.toFixed(4)}`)
    console.log('Counts only if the planned number of people was reached.')
    return 0
  }
  if (cmd === 'peek') {
    const base = o.base / 100, people = Number(o.people), looks = Number(o.looks)
    if (!(base > 0 && base < 1 && people >= looks && looks >= 1)) return bad('Give --base 3 --people 5300 --looks 14')
    const r = peek(base, people, looks)
    console.log(`Two equal versions, 2000 simulated tests: a false winner in ${pct(r.end)} when read once at the end, in ${pct(r.any)} when you stop at the first good-looking of ${looks} looks`)
    return 0
  }
  return bad('Use plan, read or peek. The first lines of this file show how')
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2))
