# Zero to Customers

**Skills that help you, and your AI coding agent, take a website or online service from an idea to paying customers.**

Open your project and ask: *"What should I do next?"* The `start` skill reads the project, finds what is missing and does the next step with you. For a site that is already online, `site-check` tests it from outside: leaked keys, https, search basics, broken links, speed and email records.

## Try it in one minute, without any AI

Needs [Node](https://nodejs.org) 18 or newer. No install, no account, nothing is sent to us.

```
node skills/site-check/scripts/check.mjs https://your-site.example
node skills/start/scripts/scan-project.mjs path/to/your/project
node skills/launch-sites/scripts/pick.mjs --kind launch --no-badge --verify
```

The last one picks from 246 places where you can list a product for free, and looks whether their submit pages still answer.

## Use it with your AI agent

In your project folder:

```
npx skills add MediaProNetCom/zero-to-customers
```

This open [tool](https://github.com/vercel-labs/skills) is made by others. It asks which skills you want and for which agent. Prefer no tool? Copy the folders you want from `skills/` into the skills folder of your agent. The format is the open [Agent Skills](https://agentskills.io) standard: a folder with a `SKILL.md`.

Then ask in plain words. You do not need to know the name of a skill:

> What should I do next?

> Check https://my-site.example and fix the worst problem first.

> Can one customer see the data of another in my app?

## The way from zero to customers

47 skills in 11 stages. Each link opens the guide for people.

| Stage | Skills |
|---|---|
| **Start here** | [start](skills/start/GUIDE.md), [site-check](skills/site-check/GUIDE.md) |
| **Idea** | [idea-check](skills/idea-check/GUIDE.md), [competitor-research](skills/competitor-research/GUIDE.md), [customer-interviews](skills/customer-interviews/GUIDE.md), [pricing-model](skills/pricing-model/GUIDE.md) |
| **Plan** | [product-plan](skills/product-plan/GUIDE.md), [choose-stack](skills/choose-stack/GUIDE.md), [site-map](skills/site-map/GUIDE.md), [data-model](skills/data-model/GUIDE.md) |
| **Design** | [brand-basics](skills/brand-basics/GUIDE.md), [design-direction](skills/design-direction/GUIDE.md), [phone-first](skills/phone-first/GUIDE.md), [accessibility](skills/accessibility/GUIDE.md) |
| **Build** | [project-setup](skills/project-setup/GUIDE.md), [login-and-accounts](skills/login-and-accounts/GUIDE.md), [database-changes](skills/database-changes/GUIDE.md), [payments](skills/payments/GUIDE.md), [email-sending](skills/email-sending/GUIDE.md), [file-uploads](skills/file-uploads/GUIDE.md), [admin-area](skills/admin-area/GUIDE.md), [api-design](skills/api-design/GUIDE.md) |
| **Check** | [testing](skills/testing/GUIDE.md), [speed](skills/speed/GUIDE.md) |
| **Security** | [security-review](skills/security-review/GUIDE.md), [secrets-safety](skills/secrets-safety/GUIDE.md), [access-rights](skills/access-rights/GUIDE.md), [privacy-and-legal](skills/privacy-and-legal/GUIDE.md), [spam-and-abuse](skills/spam-and-abuse/GUIDE.md) |
| **Go live** | [deploy](skills/deploy/GUIDE.md), [zero-downtime](skills/zero-downtime/GUIDE.md), [domain-and-dns](skills/domain-and-dns/GUIDE.md), [backups](skills/backups/GUIDE.md) |
| **Get found** | [search-basics](skills/search-basics/GUIDE.md), [ai-search](skills/ai-search/GUIDE.md), [launch-sites](skills/launch-sites/GUIDE.md), [content-plan](skills/content-plan/GUIDE.md) |
| **Sell** | [landing-page](skills/landing-page/GUIDE.md), [pricing-page](skills/pricing-page/GUIDE.md), [onboarding](skills/onboarding/GUIDE.md), [email-delivery](skills/email-delivery/GUIDE.md), [ab-testing](skills/ab-testing/GUIDE.md), [analytics](skills/analytics/GUIDE.md) |
| **Run** | [monitoring](skills/monitoring/GUIDE.md), [incident](skills/incident/GUIDE.md), [customer-support](skills/customer-support/GUIDE.md), [cost-control](skills/cost-control/GUIDE.md) |

## Every skill has two readers

- **`GUIDE.md` is for you:** what it does, what to ask, what you get, how to check it yourself.
- **`SKILL.md` is for the agent:** exact steps, the traps, and a list that must be true before it may say "done".
- **`evals.json`** holds test questions with the points a good answer must hold.

## Does it help? We measured

The same agent answered the same questions with and without each skill, and a second call checked the answers without knowing which was which. On average **72%** of the points were met without a skill and **92%** with it. All numbers: [results.json](results.json).

Read them with care: two or three questions per skill, two or three runs, written by us, one agent, text answers only. With that strong agent, three skills gained little or nothing (`phone-first`, `file-uploads`, `customer-interviews`). With a smaller agent the first two gained clearly. Repeat it with your own agent: `scripts/eval.mjs`.

## Safe to read, safe to run

Skills are instructions that an agent follows, so read them before you use them, ours too. Scripts here are short, have no dependencies, and contact only the site you name. More in [SECURITY.md](SECURITY.md).

## Help

Ideas and corrections are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

Made by Serghei Pogor, who also runs the startup directories [CodeTrendy](https://codetrendy.com/?utm_source=zero-to-customers), [MediaProNet](https://mediapronet.com/?utm_source=zero-to-customers) and [SitePatent](https://sitepatent.com/?utm_source=zero-to-customers).

[MIT license](LICENSE).
