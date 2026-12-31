---
name: project-setup
description: "Use when a new project is started or a taken-over one must be made workable: 'set up the project', 'start the repo', 'create the app', 'it works on my computer but not on the server', 'how do I run this', missing readme, or before the first feature is written."
---

# Project setup

A setup is good when a stranger, or an agent with no memory, can copy the project and have it running and checked in ten minutes. Everything that does not serve this waits. If the stack is still open, go to `skill:choose-stack` first.

## Steps for a new project

1. **Look up versions, do not remember them.** Runtime: a version with long-term support today ([Node.js](https://nodejs.org/en/about/previous-releases) lists them, other languages have the same kind of page), and one your hosting offers. Packages: ask the registry (`npm view <name> version time.modified repository.url`).
2. **Check that a package is the one you mean.** Names written from memory are sometimes wrong, and strangers register such names on purpose. Before you install: does the repository link lead to the known project, and is it alive? No to one of them: stop.
3. **Run the official starter** in an empty folder, then delete its demo page, demo pictures and unused options. Look whether it already made its own git folder inside yours.
4. **Before the first commit:** the ignore file (settings with secrets, dependencies, build output, database dumps, uploads), and `git status` read line by line. A secret in the first commit stays in the history (`skill:secrets-safety`).
5. **Settings:** `.env.example` with every name, a comment on where to get the value, and no real value. The program checks at start that all are there and stops with the name of the missing one. Otherwise it fails days later in the middle of a payment.
6. **One command for all checks,** such as `npm run check`: format, lint, types, tests, build. The automatic check on the server (CI) runs that same command, so "green here, red there" can only come from the machine.
7. **One real path through all parts:** a page that reads one row from the database, with one test. It proves more than ten configured tools.
8. **Put it online** in this state (`skill:deploy`). Hosting faults are cheap to find with one page.
9. **Prove it from a fresh copy** (below), then write the readme from the commands that really worked.

## Prove it

```
git clone . /tmp/fresh-copy && cd /tmp/fresh-copy
cp .env.example .env      # fill in local test values
npm ci && npm run check
```

A clone holds only committed files. So it finds the forgotten file, the tool that is only installed on your machine, and the setting nobody wrote down. Delete the copy after.

## Decide now, because later is expensive

| Topic | Choice | Later it costs |
|---|---|---|
| Time | Store in UTC, show in the user's zone. A birthday or an opening time is not a moment: store it without a zone | Every old row is unclear |
| Money | Whole numbers in the smallest unit, plus the currency | Rounding faults in old invoices |
| File names | Lowercase with hyphens. Mac and Windows mostly ignore case, Linux servers do not | "Module not found", only on the server |
| Lock file | Committed. CI installs exactly from it (`npm ci`, not `npm install`) | Two machines, two results |
| Settings the browser can read | Know the prefix of your framework that makes a value public. Only harmless values get it | A published key |
| Database changes | From the first table on as migration files (`skill:database-changes`) | Nobody can rebuild the database |

A wrong case already in git: `git mv Header.tsx tmp.tsx && git mv tmp.tsx header.tsx`. A plain rename is often not noticed.

## Leave out until there is a reason

Containers for local work, more than one package in the repository, a state library, a cache server, a queue, feature flags, your own component library, a second language, hooks that take longer than a few seconds. Each is an answer to a problem you do not have yet. If the user asks for one, do it and say what it costs to keep.

## Files for people and agents

- **README:** what it is in one sentence, how to start it, how to check it, how it goes live, where the settings come from. Only commands you ran.
- **AGENTS.md** (many agents read this name, some want another): under 60 lines, and only what cannot be seen in the code. Commands, things that must never be done, traps that already cost time. A description of the folder structure goes stale and is not needed.

## Taking over a project

1. Start it exactly as it is, with its old versions. Change nothing before it runs once.
2. Look for secrets in the files **and** the history, naming place and kind but never printing the value, and find out which server, database, domain and accounts belong to it, and who owns them. The owner must be the user, not the freelancer.
3. Write the readme from what worked. Add the check command, even if it only builds.
4. Then improve in separate commits. Never reformat, upgrade and repair in the same one: nobody can review it or find the fault afterwards.
5. If it does not start after an honest try, report the exact error and what is missing, such as a private package or a database copy. Do not rewrite it to get around that.

## Done when

- [ ] A fresh copy starts and passes the one check command, and you ran it
- [ ] CI ran the same command and is green, or the report says there is no CI yet
- [ ] A missing setting stops the start with its name
- [ ] The file names in the history (`git log --all --name-only`) hold no settings file, dump or build output, and a secret scanner that hides values found nothing
- [ ] Every command in the readme was run in this form
