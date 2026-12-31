import assert from 'node:assert/strict'
import { test } from 'node:test'
import { load, pick } from '../skills/launch-sites/scripts/pick.mjs'

const { sites, checkedAt } = load()
test('every row is complete and unique', () => {
  assert.match(checkedAt, /^\d{4}-\d\d-\d\d$/)
  assert.equal(new Set(sites.map((s) => s.domain)).size, sites.length)
  for (const s of sites) {
    assert.match(s.submit, /^https?:\/\//, s.domain)
    assert.ok(['dofollow', 'nofollow', 'mixed', 'none'].includes(s.link) && ['high', 'medium', 'low'].includes(s.strength) && s.kind, s.domain)
  }
})
test('filters', () => {
  const r = pick(sites, { followed: true, noBadge: true, limit: 500 })
  assert.ok(r.length > 10 && r.every((s) => s.link === 'dofollow' && !/badge|link back/i.test(s.condition ?? '')))
  assert.equal(pick(sites, { limit: 5 }).length, 5)
})
