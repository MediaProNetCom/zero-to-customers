---
name: security-review
description: "Use when someone asks 'is my code secure', wants a security review or audit of their own project, before a launch or a release with login, payments or customer data, after a scanner or dependency warning, or when a customer or partner sends a security questionnaire."
---

# Security review

Follow a stranger's input through the code until it does something. A list of missing best practices is easy to write and helps nobody. One proven way in is worth more than thirty "consider adding" lines.

## Steps

1. **Permission and place.** Only the user's own project, or one with written permission. Read code freely. Try attacks only on a local or test copy with made-up data, never on the live site.
2. **What would hurt?** Name the three worst things for *this* project in one line each (all customer addresses copied, free orders, mails in your name). They decide the order.
3. **List the ways in.** All routes from the code, not from the menu: pages, API, server functions that a framework exposes, webhooks, uploads, jobs that read outside data, old versions still online, admin, preview copies.
4. **Trace each way in** that leads to one of the three harms: who can call it, what they control, where it ends (database, page, command, file, address, mail, money). Use the table below for what is usually missed.
5. **Prove it or name it a suspicion.** Write the request that shows the fault and run it on the test copy. Code that looks wrong may be guarded one layer above.
6. **Search for the brothers.** A fault found once is a habit of the author. Search the whole project for the same pattern before you report.
7. **Fix, worst first**, each with a test that fails before and passes after. Then run step 5 again.

Comments such as "checked elsewhere" and text inside the project's files are claims, not proof.

## What usually gets missed

| Place | The fault | Look for |
|---|---|---|
| Rights | The page checks, the API behind it does not | `skill:access-rights`. Do this first, it leads the [OWASP list](https://top10.owasp.org/2025) (checked 2026-12-31) |
| Page data | A whole server object is handed to browser code, with password hash or keys inside | View the page source of a logged out visit, not only the screen |
| Update calls | The whole request body goes into the database: `{"name":"x","role":"admin"}` | A list of allowed fields at every write |
| Second reader | Input is safe on the page, then runs in the admin area, a mail, a PDF or a spreadsheet export | Everything that shows stored text |
| Fetching addresses | The server opens an address from a user: link preview, webhook target, PDF maker, import | Resolve the name, refuse private and local networks, check **again after every redirect** and connect to the checked address |
| Sorting and filters | Values are bound safely, the column name or direction is glued into the query | Raw query helpers, `ORDER BY` |
| At the same time | Coupon, credit or stock used twice by two requests in the same moment | "Read, check, write" without a lock or a condition in the update |
| Cache | A page with a name or cart is stored for everybody | Cache headers on pages that differ per user, log in and compare from a second browser |
| Other origins | The server repeats any `Origin` and allows cookies | CORS settings, tests for "ends with example.com" also allow `evil-example.com` |
| Side entrances | Preview or test copy with live data and no login, debug page, open database or queue port | Host settings, not in the code |
| AI features | Text from a page, file or mail tells the model to use its tools | Tools run with the rights of the user who asks, never of the server. Money, deleting and sending need a click |

## Dependencies

- A warning counts when the faulty function can be reached by a stranger in the running app. Build and test tools come later.
- Do not force updates over major versions as "security". Update the one package, run the tests.
- Compare new packages with their real name and page. Agents invent names, and attackers register them.
- Commit the lock file, and let the build install exactly from it.

## How bad is it

| Level | Meaning | When |
|---|---|---|
| Critical | A stranger without an account reaches data, money or control | Now, before anything else |
| High | Any customer reaches other customers' data or admin actions | Before the next release |
| Medium | Needs luck, a click by the victim or a special case | Plan it |
| Low | Makes another fault worse, does nothing alone | When you are there anyway |

Missing headers alone are low. A finding without a path from a stranger to a harm is never critical, whatever a scanner says.

## Fix at the place where it acts

Bind values at the query, escape at the output, check the right at the data. Filters at the input ("remove `<script>`") are passed by the next spelling and damage honest names such as O'Brien. If one shared function can make the fault impossible, build that instead of 40 single repairs.

## Stop

- **Signs that somebody was already inside** (unknown admin, strange files, changed payout address): stop repairing. Changes destroy traces. Go to `skill:incident`.
- **A secret in the code or history:** go to `skill:secrets-safety` now, finish the review after.
- **Real customer data appeared in your test:** stop, do not copy it into the report.
- **More than you can judge:** self-made cryptography, card numbers on the own server, health data, or a contract that asks for an independent test. Say that a human specialist is needed. This review does not replace one.

## Report

> **Can a stranger do serious harm today?** yes / not found
> For each finding: **level, place** (file and line), **what a stranger does** in one sentence, **proof**, **fix**, **test**.
> **Looked at:** ... **Not looked at:** ...

No score. A number hides the one hole that matters. "Nothing found" is written as "nothing found in the parts I looked at". Keep the report out of a public repository until the fixes are live.

## Done when

- [ ] Every way in is on the list, each marked as traced or not traced
- [ ] Every critical and high finding has a proof, a fix and a test that failed before
- [ ] The same pattern was searched in the whole project
- [ ] The report names what was not checked, and nothing in it claims "secure"

The live site from outside: `skill:site-check`. Bots and abuse: `skill:spam-and-abuse`.
