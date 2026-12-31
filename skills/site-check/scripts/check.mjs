#!/usr/bin/env node
// Checks a live website from outside. No dependencies, needs Node 18 or newer.
//   node check.mjs https://your-site.example [--only security,seo,email,speed,links] [--json]
// It only reads: normal GET requests to the site you name and public DNS lookups. Nothing is sent anywhere else.
// Exit code: 0 = nothing failed, 1 = something failed, 2 = the site could not be read.
import { resolveMx, resolveTxt } from 'node:dns/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const UA = 'zero-to-customers-site-check/1.0'
const AREAS = ['security', 'seo', 'speed', 'links', 'email']
const MAX_BODY = 3_000_000

/** One finding. status: pass | warn | fail | unknown. `skill` is the one that fixes it. */
const f = (area, id, status, found, fix = '', skill = '') => ({ area, id, status, found, fix, skill })

async function get(url, { redirect = 'follow', timeout = 15000 } = {}) {
  const start = performance.now()
  const res = await fetch(url, { redirect, headers: { 'user-agent': UA, accept: '*/*' }, signal: AbortSignal.timeout(timeout) })
  const ttfb = performance.now() - start
  const chunks = []
  let size = 0
  for await (const c of res.body ?? []) {
    chunks.push(c); size += c.length
    if (size > MAX_BODY) break
  }
  return { url: res.url, status: res.status, headers: res.headers, body: Buffer.concat(chunks).toString('utf8'), size, ttfb }
}
const quiet = (p) => p.catch(() => null)

// ---------- HTML helpers: enough for head tags and links, not a full parser ----------
const strip = (html) => html.replace(/<!--[\s\S]*?-->/g, '')
export function attrs(tag) {
  const out = {}
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4]
  return out
}
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => attrs(m[0]))
const meta = (html, key) => tags(html, 'meta').find((a) => (a.name ?? a.property ?? '').toLowerCase() === key)?.content
const visibleText = (html) => html.replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

// ---------- Security ----------
export const SECRETS = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['secret payment key', /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{16,}/],
  ['webhook secret', /\bwhsec_[A-Za-z0-9]{16,}/],
  ['cloud access key', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['code host token', /\bgh[pousr]_[A-Za-z0-9]{30,}/],
  ['AI provider key', /\bsk-[A-Za-z0-9_-]{32,}/],
  ['mail provider key', /\bSG\.[\w-]{16,}\.[\w-]{16,}/],
  ['database address with password', /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^\s:"'<]+:[^\s@"'<]+@/],
]
/** Names of the secrets found. The values are never returned, so a report can be shared. */
export const findSecrets = (text) => SECRETS.filter(([, re]) => re.test(text)).map(([name]) => name)

async function security(ctx) {
  const { page, origin } = ctx
  const out = []
  const h = page.headers
  const https = page.url.startsWith('https:')
  out.push(https ? f('security', 'https', 'pass', 'The site opens over https')
    : f('security', 'https', 'fail', 'The site does not use https', 'Get a certificate and redirect http to https.', 'security-review'))
  if (https) {
    const plain = await quiet(get(origin.replace('https:', 'http:'), { redirect: 'manual', timeout: 8000 }))
    if (plain) out.push([301, 302, 307, 308].includes(plain.status) && /^https:/.test(plain.headers.get('location') ?? '')
      ? f('security', 'http-redirect', 'pass', 'http goes to https')
      : f('security', 'http-redirect', 'fail', `http answers ${plain.status} without going to https`, 'Redirect every http address to https.', 'security-review'))
    out.push(h.get('strict-transport-security') ? f('security', 'hsts', 'pass', 'Browsers are told to always use https')
      : f('security', 'hsts', 'warn', 'No Strict-Transport-Security header', 'Add it, starting with a short max-age.', 'security-review'))
  }
  const missing = [
    ['x-content-type-options', h.get('x-content-type-options')],
    ['clickjacking protection', h.get('x-frame-options') || /frame-ancestors/.test(h.get('content-security-policy') ?? '')],
    ['referrer-policy', h.get('referrer-policy')],
  ].filter(([, v]) => !v).map(([n]) => n)
  out.push(missing.length ? f('security', 'headers', 'warn', `Missing: ${missing.join(', ')}`, 'Add them in the web server or framework settings.', 'security-review')
    : f('security', 'headers', 'pass', 'Basic protection headers are set'))

  // What a browser downloads is public. Look in the page and in the site's own scripts.
  const scripts = [...new Set(tags(page.body, 'script').map((a) => a.src).filter(Boolean).map((s) => new URL(s, page.url).href))]
    .filter((u) => new URL(u).origin === new URL(page.url).origin).slice(0, 25)
  const files = [{ url: page.url, body: page.body }, ...(await Promise.all(scripts.map((u) => quiet(get(u))))).filter(Boolean)]
  const leaks = files.flatMap((x) => findSecrets(x.body).map((n) => `${n} in ${new URL(x.url).pathname}`))
  out.push(leaks.length ? f('security', 'secrets', 'fail', leaks.join('; '), 'Replace the key at the provider first, then remove it from the browser code. Removing alone is not enough.', 'secrets-safety')
    : f('security', 'secrets', 'pass', `No known secret format in the page and ${files.length - 1} script file(s)`))

  const exposed = []
  for (const [path, looksReal] of [
    ['/.env', (b) => /^[A-Z][A-Z0-9_]+=/m.test(b) && !/<html/i.test(b)],
    ['/.git/config', (b) => /\[core\]/.test(b)],
  ]) {
    const r = await quiet(get(origin + path, { redirect: 'manual', timeout: 8000 }))
    if (r?.status === 200 && looksReal(r.body)) exposed.push(path)
  }
  out.push(exposed.length ? f('security', 'private-files', 'fail', `Anyone can download ${exposed.join(' and ')}`, 'Block it now, then replace every key that was in it.', 'secrets-safety')
    : f('security', 'private-files', 'pass', '.env and .git are not public'))

  const cookies = h.getSetCookie?.() ?? []
  const weak = cookies.filter((c) => /sess|auth|token/i.test(c.split('=')[0]) && !(/httponly/i.test(c) && /secure/i.test(c))).map((c) => c.split('=')[0])
  if (cookies.length) out.push(weak.length ? f('security', 'cookies', 'fail', `Login cookie without HttpOnly and Secure: ${weak.join(', ')}`, 'Set HttpOnly, Secure and SameSite.', 'login-and-accounts')
    : f('security', 'cookies', 'pass', 'No weak login cookie on this page'))
  return out
}

// ---------- SEO ----------
/** Groups of robots.txt: { agents, rules: [allow?, path] }. */
export function parseRobots(txt) {
  const groups = []
  let cur = null, open = false
  for (const raw of txt.split('\n')) {
    const m = /^\s*([\w-]+)\s*:\s*(.*?)\s*(?:#.*)?$/.exec(raw)
    if (!m) continue
    const key = m[1].toLowerCase()
    if (key === 'user-agent') {
      if (!open) groups.push((cur = { agents: [], rules: [] }))
      cur.agents.push(m[2]); open = true
    } else if (key === 'allow' || key === 'disallow') {
      open = false
      if (cur && m[2]) cur.rules.push([key === 'allow', m[2]])
    }
  }
  return groups
}
const blocksHome = (g) => g.rules.some(([ok, p]) => !ok && (p === '/' || p === '/*')) && !g.rules.some(([ok, p]) => ok && ['/', '/*', '/$'].includes(p))

async function seo(ctx) {
  const { page, origin } = ctx
  const html = strip(page.body)
  const out = []
  const robots = await quiet(get(`${origin}/robots.txt`))
  const groups = robots?.status === 200 && !/<html/i.test(robots.body) ? parseRobots(robots.body) : []
  const blocked = [...new Set(groups.filter(blocksHome).flatMap((g) => g.agents))]
  if (!robots) out.push(f('seo', 'robots', 'unknown', 'robots.txt could not be read'))
  else out.push(blocked.includes('*') ? f('seo', 'robots', 'fail', 'robots.txt blocks every search engine', 'Remove "Disallow: /" for "User-agent: *".', 'search-basics')
    : blocked.length ? f('seo', 'robots', 'warn', `robots.txt blocks: ${blocked.join(', ')}`, 'Fine if you chose this. AI assistants that are blocked cannot read or quote the site.', 'ai-search')
    : f('seo', 'robots', 'pass', 'Search engines and AI crawlers are allowed'))
  const noindex = /noindex/i.test(`${meta(html, 'robots') ?? ''} ${page.headers.get('x-robots-tag') ?? ''}`)
  out.push(noindex ? f('seo', 'noindex', 'fail', 'The page asks not to be shown in search', 'Remove noindex, often left over from a test site.', 'search-basics')
    : f('seo', 'noindex', 'pass', 'The page may be shown in search'))

  // <title> also exists inside inline SVG: read the one in the head.
  const head = html.split(/<\/head>/i)[0]
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1].trim()
  out.push(!title ? f('seo', 'title', 'fail', 'No title', 'Say what the product is, for whom.', 'search-basics')
    : title.length > 65 ? f('seo', 'title', 'warn', `Title has ${title.length} characters and will likely be cut`, 'Put the important words in the first 60.', 'search-basics')
    : f('seo', 'title', 'pass', `Title: "${title}"`))
  const desc = meta(html, 'description')
  out.push(desc ? f('seo', 'description', 'pass', `Description with ${desc.length} characters`)
    : f('seo', 'description', 'warn', 'No description', 'Write one or two sentences that make a searcher click.', 'search-basics'))
  const h1 = (html.match(/<h1\b/gi) ?? []).length
  out.push(h1 ? f('seo', 'h1', 'pass', `${h1} main heading(s)`) : f('seo', 'h1', 'warn', 'No main heading (h1) in the HTML', 'Give the page one clear headline.', 'landing-page'))
  const canonical = tags(html, 'link').find((a) => a.rel?.toLowerCase() === 'canonical')?.href
  let canonicalHost = ''
  try { canonicalHost = canonical ? new URL(canonical, page.url).host : '' } catch { canonicalHost = 'an invalid address' }
  out.push(!canonical ? f('seo', 'canonical', 'warn', 'No canonical address', 'Add one, so copies of the page count as one.', 'search-basics')
    : canonicalHost !== new URL(page.url).host ? f('seo', 'canonical', 'warn', `Canonical points to ${canonicalHost}`, 'Check that this is meant: search engines will prefer that address.', 'search-basics')
    : f('seo', 'canonical', 'pass', 'Canonical address is set'))
  const text = visibleText(html)
  out.push(text.length < 300 ? f('seo', 'text-without-js', 'fail', `Only ${text.length} characters of text without JavaScript`, 'Render the content on the server. Many crawlers do not run JavaScript.', 'search-basics')
    : f('seo', 'text-without-js', 'pass', 'The text is readable without JavaScript'))
  const listed = robots?.status === 200 ? /^\s*sitemap\s*:\s*(\S+)/im.exec(robots.body)?.[1] : null
  let mapUrl = `${origin}/sitemap.xml`
  try { if (listed) mapUrl = new URL(listed, origin).href } catch { /* keep the default */ }
  const map = await quiet(get(mapUrl))
  out.push(map?.status === 200 && /<(urlset|sitemapindex)\b/i.test(map.body) ? f('seo', 'sitemap', 'pass', 'Sitemap found')
    : f('seo', 'sitemap', 'warn', 'No sitemap found', 'Publish one and name it in robots.txt.', 'search-basics'))
  out.push(meta(html, 'og:image') && meta(html, 'og:title') ? f('seo', 'share-card', 'pass', 'Shared links show a title and a picture')
    : f('seo', 'share-card', 'warn', 'Shared links have no title or picture', 'Add og:title, og:description and og:image (1200x630).', 'search-basics'))
  const ld = [...page.body.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => { try { JSON.parse(m[1]); return true } catch { return false } })
  out.push(ld.includes(false) ? f('seo', 'structured-data', 'fail', 'Structured data is not valid JSON', 'Fix the JSON-LD block.', 'search-basics')
    : ld.length ? f('seo', 'structured-data', 'pass', `${ld.length} structured data block(s)`)
    : f('seo', 'structured-data', 'warn', 'No structured data', 'Add Organization and the type that fits, only with facts shown on the page.', 'search-basics'))
  out.push(/width=device-width/.test(meta(html, 'viewport') ?? '') ? f('seo', 'phone', 'pass', 'Phone width is set')
    : f('seo', 'phone', 'fail', 'No phone viewport', 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.', 'phone-first'))
  out.push(tags(html, 'html')[0]?.lang ? f('seo', 'language', 'pass', 'Page language is set') : f('seo', 'language', 'warn', 'No page language', 'Set <html lang="...">.', 'accessibility'))
  return out
}

// ---------- Speed: what can be said from outside in a few requests. Not a lab test. ----------
async function speed(ctx) {
  const { page } = ctx
  const times = [page.ttfb]
  for (let i = 0; i < 2; i++) { const r = await quiet(get(page.url)); if (r) times.push(r.ttfb) }
  const t = Math.round(times.sort((a, b) => a - b)[Math.floor(times.length / 2)])
  const kb = Math.round(page.size / 1024)
  const images = tags(strip(page.body), 'img')
  const noSize = images.filter((a) => !(a.width && a.height) && !/aspect-ratio|height/.test(a.style ?? '')).length
  return [
    t > 1500 ? f('speed', 'first-answer', 'fail', `First answer after ${t} ms (middle of ${times.length})`, 'Cache the page or find the slow query.', 'speed')
      : t > 800 ? f('speed', 'first-answer', 'warn', `First answer after ${t} ms (middle of ${times.length})`, 'Under 800 ms is a good goal.', 'speed')
      : f('speed', 'first-answer', 'pass', `First answer after ${t} ms (from this computer)`),
    page.headers.get('content-encoding') || page.size < 2048 ? f('speed', 'compression', 'pass', 'Text is compressed or tiny')
      : f('speed', 'compression', 'warn', 'The page is sent without compression', 'Turn on Brotli or gzip.', 'speed'),
    kb > 500 ? f('speed', 'html-size', 'warn', `The HTML alone is ${kb} KB`, 'Look for data sent to the browser that no visitor sees.', 'speed')
      : f('speed', 'html-size', 'pass', `HTML is ${kb} KB`),
    ...(images.length ? [noSize ? f('speed', 'image-size', 'warn', `${noSize} of ${images.length} images have no width and height`, 'Set both, or the page jumps while loading.', 'speed')
      : f('speed', 'image-size', 'pass', 'Images reserve their space')] : []),
  ]
}

// ---------- Links on the page (own site only, at most 40) ----------
async function links(ctx) {
  const { page } = ctx
  const own = new URL(page.url).origin
  const urls = [...new Set(tags(strip(page.body), 'a').map((a) => a.href).filter(Boolean).flatMap((h) => { try { const u = new URL(h, page.url); u.hash = ''; return [u] } catch { return [] } })
    // Never follow an address that may change something.
    .filter((u) => u.origin === own && !/log-?out|sign-?out|delete|remove|unsubscribe/i.test(u.pathname + u.search)).map((u) => u.href))].slice(0, 40)
  const broken = [], unread = []
  for (let i = 0; i < urls.length; i += 5)
    await Promise.all(urls.slice(i, i + 5).map(async (u) => {
      const r = await quiet(get(u))
      if (!r || r.status === 429 || r.status === 403) unread.push(u)
      else if (r.status >= 400) broken.push(`${new URL(u).pathname} (${r.status})`)
    }))
  if (!urls.length) return [f('links', 'internal', 'warn', 'No links to other pages of the site in the HTML', 'Crawlers and people need real links.', 'search-basics')]
  return [broken.length ? f('links', 'internal', 'fail', `Broken: ${broken.join(', ')}`, 'Fix the link or redirect the old address.', 'testing')
    : f('links', 'internal', unread.length ? 'unknown' : 'pass', `${urls.length - unread.length} of ${urls.length} links checked, none broken`)]
}

// ---------- Email settings of the domain ----------
export const parentDomains = (host) => { const p = host.split('.'); return p.slice(0, -1).map((_, i) => p.slice(i).join('.')) }
/** Looks a record up on the host, then on its parents. A DNS failure is null, "no record" is ''. */
async function txt(host, prefix, sub = '') {
  let failed = false
  for (const d of parentDomains(host)) {
    try {
      const hit = (await resolveTxt(sub + d)).map((r) => r.join('')).find((r) => r.toLowerCase().startsWith(prefix))
      if (hit) return hit
    } catch (e) { if (!['ENODATA', 'ENOTFOUND'].includes(e.code)) failed = true }
  }
  return failed ? null : ''
}
async function email(ctx) {
  const host = new URL(ctx.page.url).hostname.replace(/^www\./, '')
  if (!host.includes('.') || /^[\d.]+$/.test(host)) return [f('email', 'dns', 'unknown', 'No public domain, so no email settings to read')]
  const [spf, dmarc, mx] = await Promise.all([txt(host, 'v=spf1'), txt(host, 'v=dmarc1', '_dmarc.'), quiet(resolveMx(host))])
  const say = (id, v, ok, no, fix) => v === null ? f('email', id, 'unknown', `${id.toUpperCase()} could not be looked up`) : v ? f('email', id, 'pass', ok) : f('email', id, 'warn', no, fix, 'email-delivery')
  const out = [say('spf', spf, 'SPF record found', 'No SPF record', 'Add one that names the services that send your mail. Not sending mail: "v=spf1 -all".'),
    say('dmarc', dmarc, 'DMARC record found', 'No DMARC record', 'Start with "v=DMARC1; p=none" and a report address, then tighten.')]
  if (spf && /[\s]\+?all\b/.test(spf)) out.push(f('email', 'spf-open', 'fail', 'SPF allows everybody to send as this domain', 'End it with ~all or -all.', 'email-delivery'))
  if (!mx?.length) out.push(f('email', 'mx', 'warn', 'No mail server found, so replies to this domain may be lost', 'Set up receiving, or use an address that works.', 'email-delivery'))
  return out
}

export async function check(input, only = AREAS) {
  const url = new URL(/^https?:\/\//.test(input) ? input : `https://${input}`)
  const page = await get(url.href)
  if (page.status >= 400) throw new Error(`${url.href} answers ${page.status}`)
  const ctx = { page, origin: new URL(page.url).origin }
  const run = { security, seo, speed, links, email }
  const findings = []
  for (const a of only) findings.push(...(await run[a](ctx)))
  return { url: page.url, checkedAt: new Date().toISOString(), findings }
}

const MARK = { fail: 'FAIL', warn: 'WARN', unknown: '????', pass: 'ok  ' }
export function print({ url, findings }) {
  const n = (s) => findings.filter((x) => x.status === s).length
  const lines = [`${url}`, `${n('fail')} to fix, ${n('warn')} to improve, ${n('pass')} good, ${n('unknown')} not readable`, '']
  for (const s of ['fail', 'warn', 'unknown', 'pass']) for (const x of findings.filter((y) => y.status === s))
    lines.push(`${MARK[s]}  [${x.area}] ${x.found}${x.fix ? `\n        ${x.fix}${x.skill ? `  (skill: ${x.skill})` : ''}` : ''}`)
  return lines.join('\n')
}

async function main(args) {
  const i = args.indexOf('--only')
  const only = i >= 0 ? (args[i + 1] ?? '').split(',') : AREAS
  const target = args.find((a, k) => !a.startsWith('--') && (i < 0 || k !== i + 1))
  if (!target || only.some((a) => !AREAS.includes(a))) { console.error(`Usage: node check.mjs <url> [--only ${AREAS.join(',')}] [--json]`); return 2 }
  try {
    const r = await check(target, only)
    console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : print(r))
    return r.findings.some((x) => x.status === 'fail') ? 1 : 0
  } catch (e) { console.error(`Could not read the site: ${e.cause?.code ?? e.message}`); return 2 }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2))
