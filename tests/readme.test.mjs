import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'

const readme = readFileSync('README.md', 'utf8')
const json = (f) => JSON.parse(readFileSync(f, 'utf8'))

test('every file and heading the README points to exists', () => {
  const links = [...readme.matchAll(/\]\(([^)\s]+)\)|(?:src|href)="([^"]+)"/g)].map((m) => m[1] ?? m[2])
  const heads = [...readme.matchAll(/^#+ (.+)$/gm)].map((m) => m[1].toLowerCase().replace(/[^\w\- ]/g, '').replaceAll(' ', '-'))
  for (const l of links) if (l.startsWith('#')) assert.ok(heads.includes(l.slice(1)), l); else if (!/^https?:/.test(l)) assert.ok(existsSync(l), l)
})
test('every skill is in the README, and the counts are right', () => {
  const skills = json('stages.json').flatMap((s) => s.skills)
  for (const s of skills) assert.ok(readme.includes(`(skills/${s}/GUIDE.md)`), s)
  assert.ok(readme.includes(`${skills.length} free skills`))
  assert.ok(readme.includes(`${json('skills/launch-sites/data/sites.json').sites.length} places`))
})
test('the README and the picture show the measured averages', () => {
  const r = Object.values(json('results.json').skills), avg = (k) => Math.round(r.reduce((s, x) => s + x[k], 0) / r.length)
  assert.ok(readme.includes(`**${avg('without')}%** of the points were met without a skill and **${avg('with')}%** with it`))
  assert.ok(readFileSync('assets/results.svg', 'utf8').includes(`${avg('without')} percent met without a skill, ${avg('with')} percent with it`))
})
test('pictures load nothing from outside, run no script, have a title and can stand still', () => {
  for (const f of readdirSync('assets')) {
    const s = readFileSync(`assets/${f}`, 'utf8')
    assert.ok(!/<script|<foreignObject|\son\w+=|(?:href|src)="(?!#)|url\((?!#)|@import/i.test(s), f)
    assert.ok(/<title>.{10,}<\/title>/.test(s) && s.includes('prefers-reduced-motion'), f)
    assert.ok(s.length < 200_000, `${f} is too heavy`)
  }
  for (const m of readme.matchAll(/<img [^>]*>/g)) assert.match(m[0], /alt="[^"]{10,}"/)
})
