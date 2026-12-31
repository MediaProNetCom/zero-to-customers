---
name: spam-and-abuse
description: "Use when bots or people misuse a site: fake signups, spam in forms or comments, many failed logins or payments, card testing, coupon or free trial abuse, scraping, a sudden bill for SMS, mail or AI calls, or when adding a captcha, rate limits or moderation."
---

# Spam and abuse

Abuse is a business: somebody earns something from it. Find out what, and make that worthless. A defence chosen before this question annoys customers and moves the attacker one step to the side.

## Steps

1. **Is it costing money or harming people right now?** Go to "During an attack" first.
2. **Read what they do**, 20 examples and the numbers per hour. Not only the first step: what does the fake account do **after** the signup? Nothing at all, for days, is a finding too.
3. **Name the gain** with the table and choose from that row.
4. **Measure in silence first.** Let the new rule only write "would block" for some days, on normal traffic. Look at 20 of these by hand. Real customers among them: change the rule.
5. **Switch it on** with a way out for the wrongly blocked and a switch to turn it off.
6. **Look again after a week.** Attackers change, and a rule nobody looks at blocks customers for years.

## What they want

| You see | They want | What takes it away | What does not help much |
|---|---|---|---|
| Accounts with links in profile, bio or posts | Links and pages in search engines | New accounts: no public page, `noindex`, links marked `ugc nofollow` until trusted ([Google](https://developers.google.com/search/docs/monitor-debug/prevent-abuse)) | Deleting one by one |
| Contact form full of offers | Somebody reads it | A hidden trap field, a check of time to fill, a filter. Keep the refused ones for a week in a folder | A hard captcha for every customer |
| Your form sends mail to strangers | Your good name as a sender | No free text to addresses that did not confirm (`skill:email-sending`) | A limit alone |
| Many logins fail, each account a few times | Accounts with passwords known from other leaks | Limits per account **and** in total, check for leaked passwords, a second factor, a warning to the customer (`skill:login-and-accounts`) | Limits per address, they have thousands |
| Many small payments, different cards | To learn which stolen cards work | See "Card testing" | Being happy that they fail |
| SMS codes to odd countries, never entered | A share of the SMS price ([explained](https://www.twilio.com/docs/verify/preventing-toll-fraud)) | Allow only countries you sell to, limit per number range, a daily money cap | A limit per address |
| Free trials without end | Your service for free | Make the trial worth little: a small cap until payment. Compare the cost of the abuse with the cost of the fence | Asking everybody for an identity card |
| AI or other paid calls explode | Free use through your account | Login first, a cap per user **and** one for the whole site per day, on the server | A limit in the browser |
| Whole catalogue read | Your data | Limits by account, no large exports without login. What is public can be copied: decide if it matters | A war against every bot. You lose search engines with it |

The two Google and Twilio pages were checked 2026-12-31.

## Limits that work

- **Count what is attacked:** tries per account, cards per checkout, codes per phone number. Then per address, then for the whole site as the last fence.
- **Shared storage.** A counter in the memory of the server is not shared between copies and gone after a restart. On hosts that start a copy per request it never counts to two.
- **The right address.** Behind a proxy all visitors have the proxy's address, and one limit blocks everybody. The header `X-Forwarded-For` can be written by the visitor: trust only the part that your own proxy added. With IPv6 count the /64 block, since one person has all addresses in it.
- **One address, many people.** Schools, offices and phone networks share one. Per address set the limit high and slow down instead of blocking.
- **Set the number from real use:** take what the busiest honest 1 percent do in an hour and start at three times that, so that an honest person on a bad day still fits. No data yet: start loose and write it down as a guess.
- Say "try again in 10 minutes" with code 429. A silent failure makes customers write to support.
- If the counter storage is down: open for reading pages, **closed** for things that cost money per call.

## Captcha, the right way

1. The widget alone does nothing. The **server** must check the token on the request that does the work, also on the API route that the phone app uses.
2. A token is used once and is short lived: [one provider](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) gives 300 seconds (checked 2026-12-31). A customer who fills a long form for ten minutes gets an error, so ask for the token at sending. Check host and action in the answer too.
3. Show it when something is odd (second try, many from one place), not to everybody.
4. Decide what happens when the captcha service is down.
5. Trap fields: password managers fill them. Give them `autocomplete="off"`, a name that means nothing, and hide them from screen readers. A filled trap is a hint: send the message to the folder, do not throw it away.

## Card testing

Failed payments hurt as well: your decline rate rises, the card networks trust you less, and the few that pass come back as disputes: [what one provider says](https://docs.stripe.com/disputes/prevention/card-testing) (checked 2026-12-31).

Now: limit tries per checkout and per account (about 5), require a server-checked captcha before each try, close free amounts below a minimum. Look for the same pattern at "save a card", not only at "pay". Then list the successful odd ones and propose refunds: ask, since real customers can be among them. Do not let automatic repeats run on these cards.

## People who write content

- First post by a new account waits, or is visible only to its writer, until something shows trust: age, payment, a good earlier post.
- "Report" on every piece of content, and somebody who reads it. In the EU sites that store other people's content have duties here: see `skill:privacy-and-legal`.
- Threats, child abuse material, a person in danger: do not collect, forward or "moderate" by yourself. Stop, tell the user to contact the police or the official hotline of the country at once.
- Keep who removed what and why, and give people one way to object.

## During an attack

1. **Stop the cost:** switch off the one function (SMS, AI, guest payment), not the site. Ask first if customers lose something, unless a cap is already agreed.
2. Keep the logs and one hour of examples before cleaning.
3. Put in the narrowest rule that stops it, with an end date.
4. Clean up after it stopped. Mark first, delete later: hide the accounts, show the count and 20 examples, ask, then delete. Never pay mails or trial credits to them meanwhile.
5. Write down what the attacker gained, then do the steps from the top.

Do not strike back, do not flood their servers, do not publish addresses. They are mostly other victims' computers.

## Report

> **They want:** ... **Seen:** number per hour, since when **Rule:** what, where, limit and why this number **Honest people hit:** x of 20 looked at **Switch off with:** ... **Look again on:** date

## Done when

- [ ] The gain is named and the rule takes it away
- [ ] The rule runs on the server and was tried by calling the API without the page
- [ ] The number of wrongly blocked people was looked at, and they have a way out
- [ ] Every function that costs money per call has a daily cap for the whole site
- [ ] A date to look again is set, and an alarm for the next wave (`skill:monitoring`)
