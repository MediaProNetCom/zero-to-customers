import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pValue, peek, perArm, read } from '../skills/ab-testing/scripts/ab.mjs'

test('sample sizes named in the skill', () => {
  assert.equal(perArm(0.03, 0.04), 5298)
  assert.equal(perArm(0.03, 0.06), 746)
  assert.equal(perArm(0.2, 0.3), 291)
})
test('p-value and range', () => {
  assert.ok(Math.abs(pValue(1.959964) - 0.05) < 1e-5)
  const r = read(5300, 159, 5310, 214)
  assert.ok(r.low > 0.0032 && r.high < 0.0174 && r.p < 0.05)
})
test('a broken split is seen, and stopping early makes false winners', () => {
  assert.ok(read(5000, 1, 5600, 1).splitP < 0.001)
  const p = peek(0.03, 2000, 10, 400)
  assert.ok(p.any > p.end * 2)
})
