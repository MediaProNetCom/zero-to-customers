import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { test } from 'node:test'
import { check, findSecrets, parentDomains, parseRobots, print } from '../skills/site-check/scripts/check.mjs'

const j = (...p) => p.join('')
async function site(routes, run) {
  const hits = []
  const s = createServer((q, r) => { hits.push(q.url); const x = routes[q.url]; r.writeHead(x ? (x.status ?? 200) : 404, x?.headers); r.end(x?.body ?? x ?? 'no') })
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok))
  try { await run(`http://127.0.0.1:${s.address().port}`, hits) } finally { s.closeAllConnections(); s.close() }
}
const by = (r) => Object.fromEntries(r.findings.map((x) => [x.id, x.status]))
const good = `<!doctype html><html lang="en"><head><title>Invoices for bakers</title><meta name="description" content="Send invoices.">
<meta name="viewport" content="width=device-width, initial-scale=1"><link rel="canonical" href="/"><meta property="og:title" content="a"><meta property="og:image" content="/a.png">
<script type="application/ld+json">{"@type":"Organization"}</script></head><body><h1>Invoices</h1><p>${'Real words here. '.repeat(30)}</p><a href="/about">About</a><a href="/logout">Out</a></body></html>`

test('a good page passes, and a logout link is never opened', () => site({ '/': good, '/about': 'ok', '/robots.txt': 'User-agent: *\nAllow: /', '/sitemap.xml': '<urlset></urlset>' }, async (url, hits) => {
  const r = await check(url, ['seo', 'links', 'speed'])
  assert.deepEqual(r.findings.filter((x) => x.status !== 'pass'), [])
  assert.ok(!hits.includes('/logout'))
}))

test('finds the serious faults and never prints the secret', async () => {
  const key = j('sk', '_live_', 'a1'.repeat(12))
  await site({
    '/': { body: '<html><head><meta name="robots" content="noindex"><script src="/app.js"></script></head><body><a href="/gone">x</a></body></html>', headers: { 'set-cookie': 'session=1' } },
    '/app.js': `const k="${key}"`, '/.env': 'DATABASE_URL=x\n', '/.git/config': '[core]\n', '/robots.txt': 'User-agent: *\nDisallow: /',
  }, async (url) => {
    const r = await check(url, ['security', 'seo', 'links'])
    const s = by(r)
    for (const id of ['https', 'secrets', 'private-files', 'cookies', 'noindex', 'robots', 'title', 'text-without-js', 'phone', 'internal']) assert.equal(s[id], 'fail', id)
    assert.ok(!print(r).includes(key) && !JSON.stringify(r).includes(key))
  })
})

test('a page that answers every address with HTML is not an exposed .env', () => site({ '/': good, '/.env': good, '/.git/config': good }, async (url) => {
  assert.equal(by(await check(url, ['security']))['private-files'], 'pass')
}))

test('robots groups share rules, and an empty Disallow allows', () => {
  assert.deepEqual(parseRobots('User-agent: a\nUser-agent: b\nDisallow: /\n\nUser-agent: *\nDisallow:'), [{ agents: ['a', 'b'], rules: [[false, '/']] }, { agents: ['*'], rules: [] }])
})
test('helpers', () => {
  assert.deepEqual(parentDomains('app.shop.example'), ['app.shop.example', 'shop.example'])
  assert.deepEqual(findSecrets('pk_live_publishable keys are fine'), [])
})
