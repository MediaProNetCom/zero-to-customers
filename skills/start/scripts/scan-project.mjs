#!/usr/bin/env node
// Reads a project folder and says what it is built with and what is missing before real customers use it.
//   node scan-project.mjs [folder] [--json]
// Works offline, changes nothing, runs nothing from the project, and never prints the content of a secret file.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SKIP = new Set(['node_modules', '.git', '.next', '.nuxt', '.svelte-kit', '.astro', 'dist', 'build', 'out', 'vendor', '.venv', 'venv', '__pycache__', 'coverage', 'target', '.cache', '.turbo'])
const MAX_FILES = 20000

export function listFiles(root) {
  const out = [], todo = ['']
  while (todo.length && out.length < MAX_FILES) {
    const dir = todo.pop()
    let entries
    try { entries = readdirSync(join(root, dir), { withFileTypes: true }) } catch { continue }
    for (const e of entries) {
      const p = dir ? `${dir}/${e.name}` : e.name
      if (e.isDirectory()) { if (!SKIP.has(e.name)) todo.push(p) } else if (e.isFile()) out.push(p)
    }
  }
  return out
}

const STACK = [
  ['Next.js', 'next'], ['Nuxt', 'nuxt'], ['Astro', 'astro'], ['SvelteKit', '@sveltejs/kit'], ['Remix', '@remix-run/react'], ['React', 'react'], ['Vue', 'vue'], ['Express', 'express'], ['Fastify', 'fastify'], ['NestJS', '@nestjs/core'], ['Hono', 'hono'],
  ['Django', 'django'], ['Flask', 'flask'], ['FastAPI', 'fastapi'], ['Laravel', 'laravel/framework'], ['Symfony', 'symfony/framework-bundle'], ['Ruby on Rails', 'rails'],
]
const NEEDS = {
  database: ['prisma', '@prisma/client', 'drizzle-orm', 'pg', 'mysql2', 'mongoose', 'mongodb', 'typeorm', 'sequelize', 'better-sqlite3', '@supabase/supabase-js', 'firebase', 'django', 'sqlalchemy', 'psycopg2', 'psycopg2-binary', 'psycopg', 'laravel/framework', 'rails', 'doctrine/orm'],
  login: ['next-auth', '@auth/core', 'better-auth', 'lucia', 'passport', '@clerk/nextjs', '@supabase/supabase-js', 'firebase', 'django-allauth', 'devise', 'laravel/sanctum', 'laravel/breeze', 'flask-login'],
  payments: ['stripe', '@paddle/paddle-node-sdk', '@paypal/checkout-server-sdk', '@paypal/paypal-server-sdk', '@lemonsqueezy/lemonsqueezy.js', 'dodopayments', '@polar-sh/sdk', 'stripe/stripe-php', 'laravel/cashier', 'dj-stripe', 'braintree'],
  email: ['resend', 'nodemailer', '@sendgrid/mail', 'postmark', 'mailgun.js', '@aws-sdk/client-ses', 'sendgrid', 'django-anymail'],
  tests: ['vitest', 'jest', '@playwright/test', 'cypress', 'mocha', 'pytest', 'phpunit/phpunit', 'pestphp/pest', 'rspec-rails'],
  monitoring: ['@sentry/node', '@sentry/nextjs', '@sentry/react', '@sentry/browser', 'sentry-sdk', 'sentry/sentry-laravel', 'sentry-rails', '@bugsnag/js', 'rollbar', '@opentelemetry/api', 'dd-trace', 'newrelic', '@highlight-run/node'],
}

const read = (root, p) => { try { return readFileSync(join(root, p), 'utf8') } catch { return '' } }
export function dependencies(root, files) {
  const deps = new Set()
  for (const p of files) {
    const name = basename(p)
    if (name === 'package.json' || name === 'composer.json') {
      try { const j = JSON.parse(read(root, p)); for (const k of ['dependencies', 'devDependencies', 'require', 'require-dev']) Object.keys(j[k] ?? {}).forEach((d) => deps.add(d.toLowerCase())) } catch { /* not readable: skip */ }
    } else if (/^requirements.*\.txt$/.test(name)) for (const m of read(root, p).matchAll(/^\s*([A-Za-z0-9_.-]+)/gm)) deps.add(m[1].toLowerCase())
    else if (name === 'pyproject.toml') for (const m of read(root, p).matchAll(/["']?([A-Za-z0-9_.-]+)["']?\s*(?:[=<>~!]=|=\s*["'{^~\d]|["'],)/g)) deps.add(m[1].toLowerCase())
    else if (name === 'Gemfile') for (const m of read(root, p).matchAll(/^\s*gem\s+["']([\w-]+)/gm)) deps.add(m[1].toLowerCase())
  }
  return deps
}

function tracked(root) {
  try { return execFileSync('git', ['-C', root, 'ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).split('\0').filter(Boolean) } catch { return null }
}

export function scan(root) {
  root = resolve(root)
  const files = listFiles(root)
  const any = (re) => files.some((p) => re.test(p))
  const deps = dependencies(root, files)
  const has = (k) => NEEDS[k].some((d) => deps.has(d))
  const inGit = tracked(root)
  const stack = STACK.filter(([, d]) => deps.has(d)).map(([n]) => n)
  if (any(/(^|\/)wp-config\.php$|(^|\/)wp-content\//)) stack.push('WordPress')
  if (any(/\.liquid$/)) stack.push('Shopify theme')
  if (!stack.length && any(/\.html?$/)) stack.push('Plain HTML')

  const items = []
  /** state: missing | check | ok. Order in the list = order of work. */
  const add = (id, state, text, skill) => items.push({ id, state, text, skill })
  const code = files.filter((p) => /\.(m?[jt]sx?|py|php|rb|vue|svelte|astro|html?|css|go|java|cs|liquid)$/.test(p))
  const empty = code.length < 3

  // An .env in git is the one fault that cannot wait.
  const envs = (inGit ?? []).filter((p) => /(^|\/)\.env(\.[\w-]+)?$/.test(p) && !/example|sample|template|dist$/i.test(p))
  if (envs.length) add('env-in-git', 'missing', `Secret file in git: ${envs.join(', ')}. Replace the keys in it, then remove it.`, 'secrets-safety')
  else if (files.some((p) => /(^|\/)\.env(\.(local|production))?$/.test(p)) && !/^\s*(\/|\*\*\/)?\.env/m.test(read(root, '.gitignore'))) add('env-ignored', 'missing', 'A .env file exists, but .gitignore does not name it.', 'secrets-safety')
  if (!inGit) add('git', 'missing', 'No git history, so a mistake cannot be undone.', 'project-setup')
  if (empty) add('plan', 'missing', 'Almost no code yet. Check the idea and write a short plan first.', 'idea-check')
  else {
    add('readme', any(/^readme(\.\w+)?$/i) ? 'ok' : 'missing', any(/^readme(\.\w+)?$/i) ? 'README exists' : 'No README: nobody else can start the project.', 'project-setup')
    const tests = has('tests') && any(/(\.|_|\/)(test|spec)s?[./_]/i)
    add('tests', tests ? 'ok' : 'missing', tests ? 'Tests exist' : 'No tests found. Start with the path a customer pays through.', 'testing')
    const ci = any(/^\.github\/workflows\/.+\.ya?ml$|^\.gitlab-ci\.yml$|^bitbucket-pipelines\.yml$|^\.circleci\//)
    add('ci', ci ? 'ok' : 'missing', ci ? 'Automatic checks exist' : 'Nothing runs the tests automatically before a change goes live.', 'deploy')
    if (has('database')) {
      const mig = any(/(^|\/)(migrations?|drizzle)\/|(^|\/)db\/migrate\//)
      add('migrations', mig ? 'ok' : 'missing', mig ? 'Database changes are kept as migrations' : 'A database, but no migrations: changes cannot be repeated or undone.', 'database-changes')
      add('backups', 'check', 'Is the database backed up, and was a restore tried?', 'backups')
    }
    if (has('login')) add('access', 'check', 'Can one user open the data of another by changing an id?', 'access-rights')
    if (has('payments')) add('payments', 'check', 'Is the payment confirmed by a signed webhook, and safe when it arrives twice?', 'payments')
    if (has('email')) add('email', 'check', 'Are SPF, DKIM and DMARC set for the sending domain?', 'email-delivery')
    const mon = has('monitoring')
    add('monitoring', mon ? 'ok' : 'missing', mon ? 'Error reporting is installed' : 'No error reporting: customers will find faults before you do.', 'monitoring')
    const privacy = any(/privacy|datenschutz|confidentialite|privacidad/i)
    add('privacy', privacy ? 'ok' : 'missing', privacy ? 'A privacy page exists' : 'No privacy page found.', 'privacy-and-legal')
    const map = any(/sitemap/i) || ['next-sitemap', '@astrojs/sitemap', '@nuxtjs/sitemap'].some((d) => deps.has(d))
    add('sitemap', map ? 'ok' : 'missing', map ? 'A sitemap exists' : 'No sitemap found.', 'search-basics')
  }
  add('live', 'check', 'Is the site online? Then check it from outside.', 'site-check')
  return { folder: basename(root), files: files.length, stack, uses: Object.keys(NEEDS).filter(has), items }
}

export function print(r) {
  const mark = { missing: 'MISSING', check: 'CHECK  ', ok: 'ok     ' }
  return [`${r.folder}: ${r.stack.join(', ') || 'no known framework'}${r.uses.length ? `, with ${r.uses.join(', ')}` : ''} (${r.files} files)`, '',
    ...['missing', 'check', 'ok'].flatMap((s) => r.items.filter((i) => i.state === s).map((i) => `${mark[s]}  ${i.text}${s === 'ok' ? '' : `  (skill: ${i.skill})`}`))].join('\n')
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), dir = args.find((a) => !a.startsWith('--')) ?? '.'
  if (!existsSync(dir) || !statSync(dir).isDirectory()) { console.error('Usage: node scan-project.mjs [folder] [--json]'); process.exit(2) }
  const r = scan(dir)
  console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : print(r))
}
