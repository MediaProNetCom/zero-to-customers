<!-- Tables and numbers follow stages.json, the guides and results.json. tests/readme.test.mjs checks them. -->
<h1 align="center">
<img src="assets/hero.svg" width="100%" alt="Zero to customers. A zero rolls along a road from night to day, lights a lamp for each of the 11 stages, and becomes the O of a shop sign that says open.">
</h1>

<p align="center"><b>47 free skills that take you, and your AI agent, from an idea to paying customers.</b><br>
Every skill has a short guide for you and exact steps for your agent.</p>

<p align="center">
<a href="#start-in-one-minute">Start</a> &nbsp;&nbsp; <a href="#what-is-your-problem">Find help</a> &nbsp;&nbsp; <a href="#the-road">All 47 skills</a> &nbsp;&nbsp; <a href="#before-you-open-the-doors">Launch checklist</a> &nbsp;&nbsp; <a href="#does-it-really-help">Test results</a>
</p>

## Start in one minute

**1.** In your project folder, or in an empty one:

```
npx skills add MediaProNetCom/zero-to-customers
```

**2.** Ask your agent:

```
What should I do next?
```

It looks at your project, names the one thing to do next, and helps you do it. You never have to learn the names of the skills: say what you want in your own words.

<details>
<summary><b>I do not want to install anything</b></summary>
<br>

Open a skill below, copy its `SKILL.md` into the chat with your AI, and ask. Or copy the folders you like from [`skills/`](skills) into the skills folder of your agent. The format is the open [Agent Skills](https://agentskills.io) standard, and the [install tool](https://github.com/vercel-labs/skills) is made by others. It needs [Node](https://nodejs.org) 18 or newer.

</details>

## Try it without any AI

<img src="assets/demo.svg" width="100%" alt="A real run of the site check on codetrendy.com, shortened: 0 to fix, 3 to improve, 22 good, 0 not readable.">

That is a real run on one of our own sites, shortened. Four tools work on their own: no account, and nothing is sent to us. Download this repository, open its folder and run:

| Ask | Run |
|:--|:--|
| Is my site safe, findable and healthy? | `node skills/site-check/scripts/check.mjs https://your-site.example` |
| What is missing in my project? | `node skills/start/scripts/scan-project.mjs path/to/project` |
| Where can I show my product? (246 places) | `node skills/launch-sites/scripts/pick.mjs --kind launch --no-badge --verify` |
| Is version B really better? | `node skills/ab-testing/scripts/ab.mjs read --a 5300,159 --b 5310,214` |

## What is your problem?

| What hurts | Skill | Say this to your agent |
|:--|:--|:--|
| I have an idea and nothing else | [Check an idea before you build it](skills/idea-check/GUIDE.md) | *"Check this idea and tell me the cheapest test."* |
| I do not know what to charge | [Decide what to charge, and how](skills/pricing-model/GUIDE.md) | *"What should I charge, and what is left after tax and fees?"* |
| It looks like every other site | [A look of your own](skills/design-direction/GUIDE.md) | *"Give my site a look that fits my trade."* |
| It is bad on a phone | [Make it work on a phone](skills/phone-first/GUIDE.md) | *"Find what goes wrong on small screens and fix it."* |
| I am scared to touch the live database | [Change a live database safely](skills/database-changes/GUIDE.md) | *"Rename this column without breaking the live site."* |
| A key ended up in public | [Keep keys and passwords safe](skills/secrets-safety/GUIDE.md) | *"My API key was in the code. What now, in which order?"* |
| Customers might see each other's data | [Who may see what](skills/access-rights/GUIDE.md) | *"Can one customer see the data of another?"* |
| Google does not show my site | [Be found in search engines](skills/search-basics/GUIDE.md) | *"Why am I not on Google?"* |
| AI assistants never name me | [Be found by AI assistants](skills/ai-search/GUIDE.md) | *"What do AI assistants say about my product, and why?"* |
| People visit and nobody buys | [Make a page that brings customers](skills/landing-page/GUIDE.md) | *"Read my home page like a buyer. What stops them?"* |
| People sign up and never return | [Help new users to their first success](skills/onboarding/GUIDE.md) | *"Where do new users give up?"* |
| My mails land in spam | [Get your mail into the inbox](skills/email-delivery/GUIDE.md) | *"Find the real reason and fix it."* |
| The site is down right now | [When something is broken right now](skills/incident/GUIDE.md) | *"The site is down. Lead me through it."* |
| The bill suddenly exploded | [Keep costs under control](skills/cost-control/GUIDE.md) | *"What costs so much, and what can I switch off safely?"* |

## The road

Eleven stages, from the middle of the night to a busy day. Start where you are: nobody has to walk all of it.

### Start here

<img src="assets/stage-start.svg" width="100%" alt="Start here: Where do I begin?">

| Skill | What it does for you |
|:--|:--|
| **[Find your next step](skills/start/GUIDE.md)** | Looks at your project, finds what is missing, and tells you the one thing to do next. |
| **[Check a live website](skills/site-check/GUIDE.md)** | Opens your site like a visitor and a search engine would, and tests about 25 things: leaked keys, https, private files, search engine basics, share pictures, broken links, first speed numbers and email records. |

### Idea

<img src="assets/stage-idea.svg" width="100%" alt="Idea: Does anybody want this?">

| Skill | What it does for you |
|:--|:--|
| **[Check an idea before you build it](skills/idea-check/GUIDE.md)** | Finds the one thing that would sink your idea if you are wrong about it, and a cheap way to test that. |
| **[Know who else does it](skills/competitor-research/GUIDE.md)** | Finds what your customers use today, what it costs them and why they are unhappy with it. |
| **[Talk to customers and learn the truth](skills/customer-interviews/GUIDE.md)** | Prepares short talks with real people, so that you hear what they do and not only polite words. |
| **[Decide what to charge, and how](skills/pricing-model/GUIDE.md)** | Helps you decide three things in the right order: what people pay for, how often they pay, and how much. |

### Plan

<img src="assets/stage-plan.svg" width="100%" alt="Plan: What do I build first?">

| Skill | What it does for you |
|:--|:--|
| **[Plan the first version](skills/product-plan/GUIDE.md)** | Turns a big idea into a short plan. The first version lets one customer reach one result, from the first click to the payment. |
| **[Choose the tools to build with](skills/choose-stack/GUIDE.md)** | Recommends one set of tools for your project: a site builder, a shop system, or a framework with database and hosting. |
| **[Plan the pages of your site](skills/site-map/GUIDE.md)** | Decides which pages your site needs, what each one is for, what its address is and how people get from one to the next. |
| **[Decide what your database must remember](skills/data-model/GUIDE.md)** | Plans which things your app stores and how they belong together. |

### Design

<img src="assets/stage-design.svg" width="100%" alt="Design: How should it look and work?">

| Skill | What it does for you |
|:--|:--|
| **[Name, voice and a simple logo](skills/brand-basics/GUIDE.md)** | Helps you find a name you can keep, say in one sentence what you do, and make all your texts sound like one business. |
| **[A look of your own](skills/design-direction/GUIDE.md)** | Finds one idea for how your site should look, taken from your own trade, and turns it into fixed colours, letters and layout. |
| **[Make it work on a phone](skills/phone-first/GUIDE.md)** | Finds and repairs what goes wrong on small screens: pages that slide sideways, buttons under the keyboard, menus that never open, tables that do not fit. |
| **[Usable for everybody](skills/accessibility/GUIDE.md)** | Makes sure that people can use your site with a keyboard, a screen reader, large text or weak eyes. |

### Build

<img src="assets/stage-build.svg" width="100%" alt="Build: How do I build it properly?">

| Skill | What it does for you |
|:--|:--|
| **[A clean start for your project](skills/project-setup/GUIDE.md)** | Creates the project so that you, a new developer or an AI agent can start it in minutes. |
| **[Login and accounts](skills/login-and-accounts/GUIDE.md)** | Helps your AI agent build or repair sign up, login, password reset and "Sign in with ...", including the parts that are often forgotten and where accounts get stolen. |
| **[Change a live database safely](skills/database-changes/GUIDE.md)** | Your database holds everything your customers gave you. This skill makes your AI agent change it without freezing the site, losing data or breaking the version that is still running. |
| **[Take payments](skills/payments/GUIDE.md)** | Helps your AI agent build or repair payments so that everybody who paid gets what they paid for, nobody pays twice, and nobody gets it for free by accident. |
| **[Send email from your app](skills/email-sending/GUIDE.md)** | Makes sure that every mail your site should send is sent once: receipts, password resets, reminders and news. |
| **[File uploads](skills/file-uploads/GUIDE.md)** | Helps your AI agent build uploads for pictures and documents that do not vanish, do not leak and cannot be used to attack your other users. |
| **[Your back office](skills/admin-area/GUIDE.md)** | Builds the pages where you and your team look up customers, help them, refund and correct things. |
| **[An API others can rely on](skills/api-design/GUIDE.md)** | Plans the way other programs talk to your service: your mobile app, your partners, your customers' own software. |

### Check

<img src="assets/stage-check.svg" width="100%" alt="Check: Does it work, and is it fast?">

| Skill | What it does for you |
|:--|:--|
| **[Tests that catch real faults](skills/testing/GUIDE.md)** | Adds a small number of automatic checks for the things that would really hurt: wrong prices, customers who see each other's data, a broken order path. |
| **[Make it fast](skills/speed/GUIDE.md)** | Finds the one thing that makes your page slow, repairs it, and shows the time before and after. |

### Security

<img src="assets/stage-secure.svg" width="100%" alt="Security: Can somebody break in?">

| Skill | What it does for you |
|:--|:--|
| **[Security review](skills/security-review/GUIDE.md)** | Your AI agent reads your project the way an attacker would, looks for real ways in, proves them on a test copy and repairs the worst first. |
| **[Keep keys and passwords safe](skills/secrets-safety/GUIDE.md)** | Your site uses secret keys for payments, mail, hosting and more. This skill makes your AI agent store them properly, and leads you through the right steps when one got out. |
| **[Who may see what](skills/access-rights/GUIDE.md)** | Makes sure that each customer sees only their own things, also when somebody changes an address by hand or calls your site with a program. |
| **[Privacy and legal pages](skills/privacy-and-legal/GUIDE.md)** | Your AI agent finds out what your site really does with people's data, repairs what is wrong, and prepares your privacy policy, terms and cookie choice from these facts. |
| **[Stop spam and abuse](skills/spam-and-abuse/GUIDE.md)** | Finds out what the bots or cheaters on your site are after, and takes that away with as little trouble as possible for real customers. |

### Go live

<img src="assets/stage-live.svg" width="100%" alt="Go live: How do I put it online?">

| Skill | What it does for you |
|:--|:--|
| **[Put your site online](skills/deploy/GUIDE.md)** | Brings your site or app from your computer to a public address, in a way that does not disturb visitors and that you can undo. |
| **[Update without an interruption](skills/zero-downtime/GUIDE.md)** | Plans an update so that visitors notice nothing, even when the database changes. |
| **[Domain and DNS](skills/domain-and-dns/GUIDE.md)** | Connects your domain to your site, or moves it, without losing your mail. DNS is the address book of your domain: it says where the website is and where mail goes. |
| **[Backups you can trust](skills/backups/GUIDE.md)** | Makes copies of everything you cannot make again, keeps them where the same accident cannot reach them, and proves that they can be brought back. |

### Get found

<img src="assets/stage-found.svg" width="100%" alt="Get found: How do people find me?">

| Skill | What it does for you |
|:--|:--|
| **[Be found in search engines](skills/search-basics/GUIDE.md)** | Finds out why your pages do not show up in Google or Bing, and fixes the first thing that is really broken. |
| **[Be found by AI assistants](skills/ai-search/GUIDE.md)** | Checks if AI assistants and AI answers in search engines can read your site, what they say about you, and what is missing so that they can name you. |
| **[Launch your product and get listed](skills/launch-sites/GUIDE.md)** | Finds launch sites and directories that fit your product, checks that their submit pages still work, writes a text for each, and keeps track of what went live. |
| **[Plan what to write](skills/content-plan/GUIDE.md)** | Finds the few topics that can bring you customers, and turns them into a small plan you can really finish. |

### Sell

<img src="assets/stage-sell.svg" width="100%" alt="Sell: Why does nobody buy yet?">

| Skill | What it does for you |
|:--|:--|
| **[Make a page that brings customers](skills/landing-page/GUIDE.md)** | Writes or repairs your home page, product page or campaign page. First it checks if the right people visit at all, because the best page cannot sell to somebody who came by accident. |
| **[Build a clear pricing page](skills/pricing-page/GUIDE.md)** | Builds or repairs the page with your prices, so that a buyer can choose quickly and pays exactly what the page said. |
| **[Help new users to their first success](skills/onboarding/GUIDE.md)** | Finds out where new people give up after they signed up, and makes the way to their first success shorter. |
| **[Get your mail into the inbox](skills/email-delivery/GUIDE.md)** | Finds out why your mails land in spam or bounce, and fixes the real reason. |
| **[Compare two versions honestly](skills/ab-testing/GUIDE.md)** | Helps you find out which of two versions works better, and tells you before you start if you have enough visitors to ever know. |
| **[Measure what matters](skills/analytics/GUIDE.md)** | Sets up a few honest numbers: how many real people come, from where, how many sign up and how many pay. |

### Run

<img src="assets/stage-run.svg" width="100%" alt="Run: How do I keep it running?">

| Skill | What it does for you |
|:--|:--|
| **[Know before your customers do](skills/monitoring/GUIDE.md)** | Watches the few things that hurt when they break, and tells you with a clear message what to do. |
| **[When something is broken right now](skills/incident/GUIDE.md)** | Helps you through a bad hour in the right order: see what is broken, stop the harm, find the real cause, tell customers, and repair what was left behind. |
| **[Answer customers, and get fewer questions](skills/customer-support/GUIDE.md)** | Writes answers that are short, true and kind, and finds the reason why people have to ask at all. |
| **[Keep costs under control](skills/cost-control/GUIDE.md)** | Finds what your site and tools really cost, closes the holes through which a bill can explode, and shows where you can save without risk. |

## Before you open the doors

Copy this list into your project. Launch when every line is true.

- [ ] You paid yourself once, with a real card, and got the money back. [How](skills/payments/GUIDE.md)
- [ ] You did the whole order on a real phone, not in a narrow window. [How](skills/phone-first/GUIDE.md)
- [ ] Logged in as customer A, you could not open anything of customer B. [How](skills/access-rights/GUIDE.md)
- [ ] No key or password is in the code, the page or the history. [How](skills/secrets-safety/GUIDE.md)
- [ ] A backup was brought back once, not only made. [How](skills/backups/GUIDE.md)
- [ ] Your mails arrive in the inbox at two big mail providers. [How](skills/email-delivery/GUIDE.md)
- [ ] You can undo a bad update in minutes. [How](skills/deploy/GUIDE.md)
- [ ] Somebody gets a message on the phone when the site is down. [How](skills/monitoring/GUIDE.md)
- [ ] Search engines may read the pages, and test pages are closed. [How](skills/search-basics/GUIDE.md)
- [ ] The privacy page says what the site really does. [How](skills/privacy-and-legal/GUIDE.md)
- [ ] You can count how many visitors sign up and pay. [How](skills/analytics/GUIDE.md)
- [ ] You know the first ten places where you will show it. [How](skills/launch-sites/GUIDE.md)

## Does it really help?

<img src="assets/results.svg" width="100%" alt="47 towers, one for each skill. On average 72% of the points were met without a skill and 92% with it. All numbers are in results.json.">

The same agent answered the same questions with and without each skill. A second call checked the answers and did not know which was which. On average **72%** of the points were met without a skill and **92%** with it.

<details>
<summary><b>How far you can trust this</b></summary>
<br>

It is a small test: two or three questions per skill, two or three runs each, written by us, one agent, text answers only. Some skills gained little or nothing with that strong agent: `customer-interviews` (95% to 100%), `phone-first` (94% to 100%), `file-uploads` (100% to 94%). With a smaller agent, `phone-first` and `file-uploads` gained clearly.

Every number is in [results.json](results.json). Repeat it with your own agent: `scripts/eval.mjs`.

</details>

## What is inside a skill

```
skills/payments/
  GUIDE.md     for you: what it does, what to ask, what you get, how to check it
  SKILL.md     for your agent: exact steps, the traps, and when it may say "done"
  evals.json   test questions with the points a good answer must hold
```

**Safe to read, safe to run.** An agent follows a skill, so read it first, ours too. The scripts are short, need no packages and contact only the sites they check. More in [SECURITY.md](SECURITY.md).

**Something wrong or missing?** [CONTRIBUTING.md](CONTRIBUTING.md) shows how to fix a skill or add one. Free to use, change and share under the [MIT license](LICENSE).

<img src="assets/finish.svg" width="100%" alt="Now go and get your first customer. A counter turns from 0 to 1.">

<p align="center">Made by <b>Serghei Pogor</b>. When your product is ready, show it on
<a href="https://codetrendy.com/?utm_source=zero-to-customers">CodeTrendy</a>, <a href="https://mediapronet.com/?utm_source=zero-to-customers">MediaProNet</a> or <a href="https://sitepatent.com/?utm_source=zero-to-customers">SitePatent</a>.</p>
