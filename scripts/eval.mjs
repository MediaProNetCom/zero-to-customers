#!/usr/bin/env node
// Does a skill make the answer better? Asks the same question with and without it, and lets a second call judge blind.
//   AGENT="your-agent --print" node scripts/eval.mjs [skill ...] [--runs 1] [--jobs 6] [--out work/evals.json]
// AGENT is any command that reads a prompt from standard input and writes the answer to standard output.
// It runs in an empty folder. Each case costs four calls per run, so start with one skill.
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const args = process.argv.slice(2)
const opt = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args.splice(i, 2)[1] }
const runs = +opt('--runs', 1), jobs = +opt('--jobs', 6), out = opt('--out', 'work/evals.json')
const agent = process.env.AGENT
if (!agent) { console.error('Set AGENT to the command of your agent, see the top of this file.'); process.exit(2) }
const cwd = mkdtempSync(join(tmpdir(), 'ztc-eval-'))

const once = (prompt) => new Promise((ok, no) => {
  const p = spawn('sh', ['-c', agent], { cwd, stdio: ['pipe', 'pipe', 'ignore'] })
  const t = setTimeout(() => p.kill(), 240000)
  let s = ''
  p.stdout.on('data', (d) => (s += d))
  p.on('close', (c) => { clearTimeout(t); c === 0 && s.trim() ? ok(s.trim()) : no(new Error(`agent ended with ${c}`)) })
  p.stdin.on('error', () => {}); p.stdin.end(prompt)
})
const ask = (p) => once(p).catch(() => once(p))

async function judge(c, answer) {
  const text = await ask(`Judge an answer strictly. For each expectation say whether the answer clearly meets it. A vague hint is not enough.\n\nQUESTION\n${c.prompt}\n\nANSWER\n${answer}\n\nEXPECTATIONS\n${c.expect.map((e, i) => `${i + 1}. ${e}`).join('\n')}\n\nReply with only a JSON array of ${c.expect.length} booleans.`)
  const list = JSON.parse(/\[[^\]]*\]/.exec(text)?.[0] ?? 'null')
  if (!Array.isArray(list) || list.length !== c.expect.length) throw new Error('judge gave no usable verdict')
  return list.map(Boolean)
}

const names = args.length ? args : readdirSync('skills')
const work = []
for (const name of names) {
  const skill = readFileSync(join('skills', name, 'SKILL.md'), 'utf8')
  JSON.parse(readFileSync(join('skills', name, 'evals.json'), 'utf8')).forEach((c, i) => {
    for (let r = 0; r < runs; r++) for (const arm of ['without', 'with']) work.push({ name, case: i, arm, c, prompt: arm === 'with' ? `Follow this skill. You cannot run tools here, so answer in text.\n\n<skill>\n${skill}\n</skill>\n\nUser: ${c.prompt}` : `You cannot run tools here, so answer in text.\n\nUser: ${c.prompt}` })
  })
}
const results = []
await Promise.all(Array.from({ length: jobs }, async () => {
  for (let w; (w = work.shift());) {
    try { const answer = await ask(w.prompt); results.push({ name: w.name, case: w.case, arm: w.arm, met: await judge(w.c, answer), expect: w.c.expect, answer }) }
    catch (e) { results.push({ name: w.name, case: w.case, arm: w.arm, error: e.message }) }
  }
}))
mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, JSON.stringify(results, null, 1))
const score = (n, arm) => { const m = results.filter((r) => r.name === n && r.arm === arm && r.met).flatMap((r) => r.met); return m.length ? Math.round((100 * m.filter(Boolean).length) / m.length) : NaN }
console.log('without  with  skill')
for (const n of names) console.log(`${String(score(n, 'without')).padStart(6)}%${String(score(n, 'with')).padStart(5)}%  ${n}`)
const failed = results.filter((r) => r.error).length
if (failed) { console.log(`${failed} answer(s) could not be read and are not counted`); process.exitCode = 1 }
