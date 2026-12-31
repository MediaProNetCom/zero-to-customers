#!/usr/bin/env node
// Refuses anything that must not be in a public repository.
//   node scripts/leak-guard.mjs --staged     staged content (pre-commit)
//   node scripts/leak-guard.mjs --all        every tracked or new file (CI)
//   node scripts/leak-guard.mjs --history    every line and message ever committed (pre-push)
//   node scripts/leak-guard.mjs --message F  a commit message
// A private word list can be added without publishing it:
//   git config leakguard.denylist /path/outside/the/repo.txt   (one regex per line, # = comment)
// A finding is reported by place and rule. The matched text is never printed.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const RULES = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['cloud access key', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['code host token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|glpat-[\w-]{20,})\b/],
  ['payment key', /\b(?:sk|rk|pk|whsec)_(?:live_|test_)?[A-Za-z0-9]{20,}\b/],
  ['AI provider key', /\bsk-[A-Za-z0-9_-]{24,}\b/],
  ['mail provider key', /\b(?:re_[A-Za-z0-9]{8,}_[A-Za-z0-9]{12,}|SG\.[\w-]{16,}\.[\w-]{16,})\b/],
  ['chat token', /\bxox[abprs]-[A-Za-z0-9-]{12,}\b/],
  ['google key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['signed token', /\beyJ[\w-]{12,}\.eyJ[\w-]{12,}\.[\w-]{12,}/],
  ['password in address', /\b[a-z][a-z0-9+.-]*:\/\/[^\s:/@<>{}$]+:(?!password@|pass@|\*+@)[^\s@/<>{}$]{4,}@/i],
  ['home folder path', /(?<![\w.-])(?:\/Users|\/home)\/(?!you\b|user\b|name\b|runner\b|app\b)[a-z][\w.-]+/],
]

// Addresses reserved for documentation, loopback and resolvers everybody knows.
const IP_OK = /^(?:127\.|0\.0\.0\.0$|192\.0\.2\.|198\.51\.100\.|203\.0\.113\.|10\.0\.0\.|255\.|1\.1\.1\.1$|8\.8\.8\.8$)/
const MAIL_OK = /@(?:[\w-]+\.)*(?:example\.(?:com|org|net)|users\.noreply\.github\.com)$/i
const IP = /(?<![\w.])(?:\d{1,3}\.){3}\d{1,3}(?![\w.]*\d)/g
const MAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/gi

export function scanLine(line, extra = []) {
  const found = [...RULES, ...extra].filter(([, re]) => re.test(line)).map(([name]) => name)
  for (const ip of line.match(IP) ?? [])
    if (ip.split('.').every((n) => +n <= 255) && !IP_OK.test(ip)) found.push('IP address')
  for (const mail of line.match(MAIL) ?? []) if (!MAIL_OK.test(mail) && !/^git@/.test(mail)) found.push('email address')
  return [...new Set(found)]
}

export function loadDenylist(path) {
  if (!path) return []
  if (!existsSync(path)) throw new Error('leakguard.denylist is set but the file is missing')
  return readFileSync(path, 'utf8').split('\n').map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#')).map((l) => ['private word list', new RegExp(l, 'i')])
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 29, stdio: ['ignore', 'pipe', 'ignore'] })
const names = (out) => out.split('\0').filter(Boolean)

function* sources(mode, arg) {
  if (mode === '--message') yield ['commit message', readFileSync(arg, 'utf8')]
  else if (mode === '--staged')
    for (const f of names(git('diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'))) yield [f, `${f}\n${git('show', `:${f}`)}`]
  else if (mode === '--all')
    for (const f of names(git('ls-files', '-co', '--exclude-standard', '-z'))) if (existsSync(f)) yield [f, `${f}\n${readFileSync(f, 'utf8')}`]
  else if (mode === '--history')
    yield ['history', git('log', '--all', '-p', '--no-color', '--format=%an%n%cn%n%ae%n%ce%n%B').split('\n').filter((l) => !/^(?:index |@@ )/.test(l)).join('\n')]
  else throw new Error('Use --staged, --all, --history or --message FILE')
}

function main([mode, arg]) {
  let path = ''
  try { path = git('config', 'leakguard.denylist').trim() } catch { /* not set: the public rules still apply */ }
  const extra = loadDenylist(path)
  let bad = 0
  for (const [name, text] of sources(mode, arg))
    text.split('\n').forEach((line, i) => {
      for (const rule of scanLine(line, extra)) {
        bad++
        // Line 1 is the file name itself, so the content starts at 2.
        console.error(`BLOCKED ${name}:${i || 'name'}  ${rule}`)
      }
    })
  if (bad) { console.error(`\n${bad} finding(s). Remove them; do not bypass this check.`); return 1 }
  console.log(`leak-guard ${mode}: clean${extra.length ? ` (with ${extra.length} private patterns)` : ''}`)
  return 0
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)))
