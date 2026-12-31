# Zero to Customers

**Skills that help you, and your AI coding agent, take a website or online service from an idea to paying customers.**

Open your project and ask: *"What should I do next?"* The `start` skill reads the project, finds what is missing and does the next step with you. For a site that is already online, `site-check` tests it from outside: leaked keys, https, search basics, broken links, speed and email records.

> **Status: being built.** [catalog.json](catalog.json) lists the skills that are ready. [stages.json](stages.json) lists all that are planned.

## Try it in one minute, without any AI

Needs [Node](https://nodejs.org) 18 or newer. No install, no account, nothing is sent to us.

```
node skills/site-check/scripts/check.mjs https://your-site.example
node skills/start/scripts/scan-project.mjs path/to/your/project
node skills/launch-sites/scripts/pick.mjs --kind launch --no-badge --verify
```

The last one picks from 246 places where you can list a product for free, and looks whether their submit pages still answer.

## Use it with your AI agent

The skills follow the open [Agent Skills](https://agentskills.io) format: a folder with a `SKILL.md`. Copy the folders you want into the skills folder of your agent, or of your project. Then ask in plain words. You do not need to know the name of a skill.

## The way from zero to customers

| Stage | Questions it answers |
|---|---|
| Idea | Does anybody want this? Who else does it? What could it cost? |
| Plan | What do I build first, with what? |
| Design | How should it look and work, also on a phone and for everybody? |
| Build | Login, database, payments, email, files, admin |
| Check | Does it work, and is it fast? |
| Security | Is a key public? Can users see each other's data? |
| Go live | Domain, deploy, updates without downtime, backups |
| Get found | Search engines, AI assistants, launch sites |
| Sell | Landing page, prices, first use, emails, tests, numbers |
| Run | Errors, outages, support, costs |

## Every skill has two readers

- **`GUIDE.md` is for you:** what it does, what to ask, what you get, how to check it yourself.
- **`SKILL.md` is for the agent:** exact steps, the traps, and a list that must be true before it may say "done".
- **`evals.json`** holds test questions. A skill has to give a better answer than the agent gives without it.

## Safe to read, safe to run

Skills are instructions that an agent follows, so read them before you use them, ours too. Scripts here are short, have no dependencies, and contact only the site you name. More in [SECURITY.md](SECURITY.md).

## Help

Ideas and corrections are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

Made by Serghei Pogor, who also runs the startup directories [CodeTrendy](https://codetrendy.com), [MediaProNet](https://mediapronet.com) and [SitePatent](https://sitepatent.com).

[MIT license](LICENSE).
