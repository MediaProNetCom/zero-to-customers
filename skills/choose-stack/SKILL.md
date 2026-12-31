---
name: choose-stack
description: "Use when somebody must choose or question the tools for a website, shop or app: 'which framework', 'which database', 'where do I host', 'WordPress or custom', 'no-code or code', 'is my stack outdated', 'should I rewrite it', or wants to know what it costs to run. Use it before project setup."
---

# Choose the stack

Choose the least amount of own technology that carries the path in the plan. The best stack is nearly always **the one its owner can repair at night**. Quality differences between well-known tools are smaller than the difference between known and unknown. Give one recommendation, not a comparison of six.

## Steps

1. **Look at what exists.** If there is working code, the answer is "keep it" until a named requirement cannot be met. See Rewrites.
2. **Ask at most three things** the files do not show: who maintains it after launch and what do they know, what must it do that is unusual, what may it cost per month.
3. **Take the first row that is true** in the table below. Lower rows mean more work for ever, not only at the start.
4. **Go through the hard limits.** One hit can overturn the choice.
5. **Look up today's facts**: versions, plan terms, prices. Your memory of them is old.
6. **Try the riskiest part** in a throwaway project before you commit: the odd integration, the import, the library for the special thing. An hour here saves the rewrite.
7. **Write the decision** in the shape below.

## Which kind

| What it is | Take | Go lower only if |
|---|---|---|
| Pages that change rarely, no login | Site builder, or a static site if someone can edit it | Owner wants to publish without help, often |
| Many articles, several editors | A content system the editors have used | The content is only one part of an app |
| A shop with normal products | Hosted shop system | A rule of the shop (rental, made to measure, tenders) does not fit, and an extension was tried |
| Bookings, forms, courses, member area | Ready service inside a simple site | The booking *is* the product |
| A tool for few internal users | Spreadsheet or no-code | Other people's data must be kept strictly apart |
| An own product with logins and own rules | One full framework, one relational database, one host | (last row) |

For the last row, the default without a reason against it: **one application, one repository, one deploy.** The framework is the one the maintainer knows. If nobody knows any, take one with login, database migrations, forms, mail and background jobs either built in or in one documented standard way, as each gap is a decision and a thing to update. Server-made HTML for anything search engines should find.

Needs a reason written down: separate frontend and API, microservices, a second database, a document store for data that has relations, a queue server, a container cluster, GraphQL, an own login system. "It scales" is not a reason without a number of users and what breaks at that number.

## Hard limits

Check each one that applies against the documentation of the *exact plan*:

- **Long work** (reports, video, imports, AI calls): functions on demand are cut off after a time limit. You need a worker or a queue.
- **Open connections** (live chat, live updates): many function hosts do not hold them.
- **Files on disk**: gone at the next deploy on many hosts. Use object storage (`skill:file-uploads`).
- **Many small functions and one database**: they use up its connections. You need a pooler, or a server that stays on.
- **Scheduled jobs**: how often does the plan allow them, and does anyone notice a missed one?
- **Where data is stored**: can a region be chosen, for the database *and* the backups and the logs?
- **Distance**: app and database in the same region, or each query pays the trip.
- **Mobile app stores**: only if an installed app is truly needed. A site that works on a phone is the first step (`skill:phone-first`).

## Free plans

Good for trying, risky for selling. Read four things in the terms, not on the price page:

1. **Commercial use.** Example: one popular host allows its free plan only for "personal or non-commercial use" and may remove projects without notice: [terms, section 4](https://vercel.com/legal/terms).
2. **Pausing.** Example: a popular database service [pauses free projects](https://supabase.com/docs/guides/platform/free-project-pausing) after 7 days of low activity.
3. **Backups.** Often missing. The same service lists automatic backups [only from the paid plan](https://supabase.com/pricing).
4. **At the limit**: does it stop, or send a bill? Set a spending limit where one exists.

(Examples checked 2026-12-31. Read the page again, these change.)

## Facts to look up, not remember

- The newest **stable** version and its end of support: the project's release page or [endoflife.date](https://endoflife.date). For Node, production should use [an LTS release](https://nodejs.org/en/about/previous-releases). Start with a version that has at least two years left, where one exists.
- Is it alive? Last release, open security reports, more than one maintainer. For a small library, ask whether you could replace it in a day.
- Do the exact versions work together? Host runtime, framework, database driver. Read the framework's requirements page.
- Install with the official generator or package manager. Never type a package name from memory: a wrong name can be a harmful package.

## Costs

Work out three points from today's price pages: now, at 100 active customers, and at the size where the user would be happy. Include what is billed per person in the team, per mail, per stored or sent gigabyte, and the paid plan that a customer's demand (backup, logs, single sign-on) forces. State the date. If the price page cannot be opened, write "not checked".

## The way out

Before signing up, find the export button in the documentation. The user, not an agency or a builder, must own the domain, the hosting account, the code and the customer list. Data without an export (passwords, reviews, subscriptions with saved cards) is the real lock-in. Name it.

## Rewrites

"Old" is not a fault. Valid reasons: no more security updates and no upgrade path, a needed feature proven impossible, nobody can be found to maintain it. Then replace it part by part behind the same addresses, with the old one running. A complete rewrite stops all progress, and must first rebuild every forgotten special case. Slow pages are usually a query or a picture: see `skill:speed` first.

## Output

```
Decision:    <kind>: <framework + version> / <database> / <host + plan> / <mail, payment, files>
Because:     2 or 3 reasons that come from this project
Not chosen:  the closest alternative, and why not
Limits seen: which hard limits apply, link to the page, date
Cost:        now / 100 customers / goal, per month, from pages read on <date>
Way out:     how data and domain leave
Change if:   <a fact that would overturn this>
Tried:       what the test project proved
```

Save it in the repository, as a later person will ask "why this?". Next: `skill:data-model`, then `skill:project-setup`.

## Done when

- [ ] One stack is recommended, with a reason from this project
- [ ] The person who will maintain it is named, and knows it or agreed to learn it
- [ ] Every price, version and plan limit has a link and a date, or says "not checked"
- [ ] Commercial use, pausing and backups were read for each free plan
- [ ] The riskiest part ran once
- [ ] The user agreed before any account was opened or anything bought
