---
name: analytics
description: "Use when someone wants to add analytics or tracking, asks 'how many visitors do I have', 'where do my customers come from', 'what should I measure', 'is this rate good', sees numbers that do not match between tools, a sudden jump or drop, bot traffic, or needs a funnel, UTM links, a dashboard or a weekly report."
---

# Analytics

A number is useful when someone will do something different because of it. So start from the decision, count few things, and count them **where they really happen**: orders and signups in your database, visits in the browser. Most wrong conclusions come from bots counted as people, a base that does not fit, or a change in the measuring that looks like a change in the business.

## Steps

### 1. Which decision?

Ask: "What would you do if the number were half as big?" No answer, no tracking. Then write the chain of this business, five numbers at most:

*fitting visitors -> signups or carts -> first real result -> paying -> still there after a month*

The weakest link decides the work: visitors `skill:launch-sites` or `skill:search-basics`, signups `skill:landing-page`, first result `skill:onboarding`, paying `skill:pricing-page`, staying `skill:customer-interviews`.

Is it weak? Compare with your own past, not with an "industry average": those mix other prices, countries and ways of counting. Never quote one without a source you opened.

### 2. Look before you add

Search the project and the live page for tracking that already exists. Two copies of the same script, or one directly and one through a tag manager, double every count. Compare any tool with the database for one known day.

### 3. Few events, exactly defined

Write this table into the project before any code:

| Event | Fires when exactly | Where | Fields | Used to decide |
|---|---|---|---|---|
| `signup_completed` | Account row was saved | Server | source, plan | Page or source to work on |
| `order_paid` | Payment provider confirmed it | Server, from the webhook | order id, sum, currency | Money by source |

- **Money and signups come from the server.** A thank-you page misses people who close the tab and counts those who reload. The payment provider can also send the same message twice: one row per order id.
- Past tense for things that happened. `signup_clicked` is not a signup.
- Never change the meaning of a name. New meaning, new name, date noted.
- Money with its currency, before or after tax and refunds, said in the name or the table.
- **No personal data in events, and none in addresses.** Email addresses, names and reset tokens in a URL travel to the analytics provider and other sites. Look at real requests in the browser's network view for it.

### 4. People, not machines

- A server log counts everything that asks: search and AI crawlers, uptime checks, scanners, link previews. It is not a number of visitors.
- Browser scripts miss people who block or refuse them, and still count bots that run JavaScript. Tools remove **known** bots only; one widely used tool also [does not show how many it removed](https://support.google.com/analytics/answer/9888366) (checked 2026-12-31).
- **Signs of a machine:** no second page and no scroll from many addresses at the same second, one country without any customer, very old browser versions, only `/` or only form pages, night equal to day. One sign is a hint, several together are a reason.
- Mark suspects and leave them out of the report. Do not delete the raw data: filters are wrong sometimes, and then you can calculate again.
- Leave out yourself, the team, test orders and the monitoring.
- Clicks in emails come partly from security scanners that open every link within seconds. Opens are worse, since some mail programs load the pictures for everybody. Judge a mail by signups or orders.

### 5. A rate needs the right base

- **Same people above and below the line.** Signups of this week divided by visitors of this week works only when people decide at once. For slow purchases follow the group that came in one week.
- People, visits or page views: choose one, write it beside the rate.
- Average order value and average time are pulled by a few extremes. Show the middle value too.
- **Small counts jump.** As a rough rule, a count of 9 moves by about 3 either way through pure chance, 100 by about 10 (the square root). "6 signups after 4" is no growth. Below about 30, give the count and not a percentage.
- A total can fall while every part rises, when the mix changes. Look by source and by phone or computer before you explain a change.

### 6. Where do they come from?

- Mark the links **you** place (mail, ads, posts) with `utm_source`, `utm_medium`, `utm_campaign`, always lower case from one written list: tools treat [`Google` and `google` as two sources](https://support.google.com/analytics/answer/10917952) (checked 2026-12-31).
- **Never on links inside your own site.** They overwrite the real source.
- A payment page on another domain returns the buyer, and the sale is credited to the payment provider. Set it as [an unwanted referral](https://support.google.com/analytics/answer/10327750) or whatever your tool calls it.
- Save the first source with the account at signup. Weeks later, when the person pays, the browser has forgotten it.
- A redirect that drops the address parameters loses the source. Test each marked link once to the end.
- "Direct" means "unknown", with apps, messengers, many AI assistants and typed addresses in it. One free text field, "How did you hear about us?", fills part of this gap.

### 7. Consent

Rules depend on where the visitors are and what the tool stores: `skill:privacy-and-legal`. In practice: check in the network view that nothing starts before a needed consent, and after a "no". A "cookieless" label does not settle the question by itself. After a change to the banner, compare only with numbers from the same banner.

### 8. A number jumped: check the measuring first

1. Did the database see it too? Orders there and not in the tool, or the other way round, shows which one is broken.
2. What was released that day: script, banner, redirect, filter, tag manager?
3. One source, country, page or browser? That is mostly a bot, a mention or a fault.
4. Compare the same weekdays, whole days only and one time zone. Today is not over yet.
5. Only now look for a reason in the business.

A conversion rate that doubles overnight is more often a lost visitor count than a better page.

### 9. The weekly look

One small table: the chain from step 1, this week, last week, the same people after four weeks, with counts beside rates. Under it one sentence: *what we change because of it*. If three weeks bring no such sentence, measure something else. Releases, prices, campaigns and tracking changes go into a dated list next to it, because nobody remembers them in March.

## Report

*Answer first. Then the number with its base, time and source, how sure it is, what is not counted, and the decision.* Say "not measured" where it is so, and never fill a gap with an estimate that looks like a count.

## Done when

- [ ] Each event has a written definition and a decision it serves
- [ ] One real signup or test order was followed: exactly one event, right sum, right source
- [ ] Orders and signups agree with the database for one whole day, or the difference is explained
- [ ] Bots, team and tests are left out of the report, and the report says how
- [ ] No personal data in the network requests to the tool; nothing starts before a needed consent
- [ ] Every rate names its base, and small counts are shown as counts
