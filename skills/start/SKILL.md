---
name: start
description: "Use when someone wants to build, launch, improve or sell a website, web app, shop or online service and it is not clear what to do next. Also for 'where do I start', 'what is missing', 'is my project ready for customers', 'review my whole project', or when several other skills could fit."
---

# Start

Find out where the project stands, then do the one step that matters most now. The value is in choosing, so end with one next step and not with a list of everything.

## Steps

1. **Read before asking.** If there is a project folder, run the scanner from this skill's folder:
   `node scripts/scan-project.mjs <project folder>`
   It works offline and changes nothing. If the site is online and belongs to the user, also use `skill:site-check`.
2. **Ask only what the files cannot tell**, in one message, at most three questions:
   - Who is it for, and what do they get?
   - Does anyone use it or pay for it today?
   - What should be true in four weeks?
   If the user has already said it, skip the question. If they do not answer, write down your assumption and go on.
3. **Place the project** with the table below. Take the first row that is true.
4. **Say it in this shape**, at most 200 words in all. How to do the step comes when you start it, not here:
   - *Where you are:* one sentence.
   - *Next step:* one thing and why it comes first.
   - *After that:* at most three more, one line each.
   - *Can wait:* what does not matter yet. Always name here what the user asked for if it is a later step.
5. **Start the next step** with its skill, unless it costs money, publishes something, deletes data or changes a live system. For those, ask first.

## What comes first

| What is true | Next skill |
|---|---|
| A secret is public: in git, in the page, in a file anyone can open | `skill:secrets-safety` |
| Live, and broken for customers right now | `skill:incident` |
| Customers can see each other's data, or nobody has checked | `skill:access-rights` |
| Only an idea | `skill:idea-check` |
| The idea is tested, nothing is built | `skill:product-plan`, then `skill:choose-stack` |
| Being built, never online | `skill:deploy`: a small version online early shows problems early |
| Online, with customer data and no tested backup | `skill:backups` |
| Online, takes money, the payment was never tested end to end | `skill:payments` |
| Online, nobody visits | `skill:launch-sites` and `skill:search-basics` |
| Visitors, but no signups | `skill:landing-page` |
| Signups, but nobody stays | `skill:onboarding` |
| Users, but nobody pays | `skill:pricing-page` |
| Paying customers | `skill:monitoring`, then the weakest number in `skill:analytics` |

## Watch for

- The user asks for a late step (a logo, ads, more features) while an early one is open (nobody has said they want it). Say so once, in one sentence, then respect the choice.
- The scanner reads files and dependencies. "Missing" means it found no trace: look yourself before you call it a fault. "Check" means that files cannot answer it.
- A small site needs a small answer. A one-page site for a cafe does not need error reporting, migrations or A/B tests.

If a skill named here is not installed, do the step with your own knowledge and say that the skill exists.

## Done when

- [ ] The user knows the one next step and why it comes first
- [ ] That step is started, or waits for a yes you asked for
- [ ] Every fault you named was seen in a file, in a tool result or was told by the user
