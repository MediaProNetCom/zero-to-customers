import assert from 'node:assert/strict'
import { test } from 'node:test'
import { scanLine } from '../scripts/leak-guard.mjs'

// Fake secrets are joined at run time, so this file passes the guard itself.
const j = (...p) => p.join('')

test('finds what must not be published', () => {
  const cases = {
    'private key': j('-----BEGIN RSA PRIV', 'ATE KEY-----'),
    'cloud access key': j('AK', 'IA', 'ABCDEFGHIJKLMNOP'),
    'code host token': j('gh', 'p_', 'a'.repeat(36)),
    'payment key': j('sk', '_live_', 'a1'.repeat(14)),
    'AI provider key': j('sk', '-', 'a1'.repeat(16)),
    'password in address': j('postgres://admin', ':hunter22', '@db/app'),
    'home folder path': j('/Us', 'ers/somebody/code'),
    'IP address': j('ssh root@', '45.', '67.89.10'),
    'email address': j('person', '@', 'gmail.com'),
  }
  for (const [rule, line] of Object.entries(cases)) assert.ok(scanLine(line).includes(rule), rule)
})

test('lets documentation values through', () => {
  for (const line of ['you@example.com', '203.0.113.7', '127.0.0.1:3000', 'postgres://user:password@localhost/app', '/home/you/app', 'https://shop.example/home/products/new', 'version 1.2.3', 'git@github.com:a/b.git', 'STRIPE_SECRET_KEY=sk_live_...'])
    assert.deepEqual(scanLine(line), [], line)
})

test('uses a private word list', () => {
  assert.deepEqual(scanLine('about Project X', [['private word list', /project x/i]]), ['private word list'])
})
