# How to write a skill here

A skill earns its place when an agent does the job **better with it than without it**. General advice that every agent already knows is left out.

## Files

```
skills/<name>/
  SKILL.md      for the agent
  GUIDE.md      for a person
  evals.json    two or more test cases
  references/   optional: long tables, templates
  scripts/      optional: Node, no dependencies
```

## Order of work

1. Write `evals.json` first: real requests, as a person would type them, and what a good answer must hold.
2. Ask an agent without the skill. Note what it gets wrong, skips or makes up.
3. Write `SKILL.md` against exactly those faults.
4. Ask again with the skill. No difference: change it or drop it. `scripts/eval.mjs` does steps 2 and 4 for you, with a blind judge.

## SKILL.md

- Frontmatter with `name` and `description`. The description starts with "Use when" and holds the words people really type, also the symptoms. It says when, not how. 80 to 600 characters, in double quotes.
- Then: one paragraph with the main idea, `## Steps`, the traps, and `## Done when` with points that can be checked.
- At most 260 lines. Longer material goes to `references/`.
- Works for any stack. Where code is needed, one good example in the most common form.
- Give the reason with a rule, so that the agent can judge cases the rule did not foresee.
- Facts that change (prices, limits, laws, rules of a platform): name the official page to read, with the date you checked it. Never a number from memory.
- Ask the user before anything that costs money, publishes, deletes data or touches a live system.
- Another skill is written as `skill:name` in backticks.

## GUIDE.md

Simple English for somebody who is not a developer. The parts are `## What it does`, `## When to use it`, `## How to ask`, `## What you get` and `## Check it yourself`. About one screen.

## Both

Short sentences. No long dashes, no sales words, no invented numbers or customers.

## Before you send it

```
npm run catalog
npm run check
```
