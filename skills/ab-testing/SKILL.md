---
name: ab-testing
description: "Use when someone wants to compare two versions of a page, price, email or flow, asks 'which version is better', 'is this result significant', 'can I stop the test', 'how many visitors do I need', wants to split traffic or roll out a change to half of the users, or draws a conclusion from a small difference in numbers."
---

# A/B testing

Most small sites cannot run most tests. The first job is to find out whether this test can give an answer at all, before any code is written. The second is to fix the end before the start, because a test that is stopped when it looks good finds "winners" between two equal versions.

## Steps

### 1. Should this be a test?

| Situation | Do this |
|---|---|
| A bug, a security hole, a wrong legal text, an unreadable phone page | Fix it for everybody. Nobody should get the broken half |
| The step was never watched with real people | Watch five first (`skill:customer-interviews`). It is faster and tells why |
| The needed number of people takes more than about 8 weeks | No test: people clear cookies and change devices, the season turns, and you cannot touch the page meanwhile. See "Too little traffic" |
| A price | Read "Testing a price" first |
| Everything else that users notice | Test |

### 2. Write the plan before the code

- **One main number**, a yes or no per person, as near to money as the traffic allows: paid, booked, finished setup. A click on a button is a weak choice: a louder button gets more clicks and may bring no buyer more.
- **One or two numbers that must not get worse**: refunds, cancellations, support requests, page speed.
- **The rate today**, counted per person who reaches the changed part, without bots and your own team (`skill:analytics`). Not per page view: one person who reloads ten times is not ten chances.
- **The smallest gain worth having.** This is a business choice. Ask: "Would you keep this change for 5 % more buyers, or only for 30 %?"
- **The end:** the number of people and the date. Whole weeks only, two at the least, because Sunday buyers differ from Tuesday buyers.

### 3. Work out how many people

From this skill's folder, `node scripts/ab.mjs plan --base 3 --to 4 --weekly 1500`. By hand, for the usual 5 % error and 80 % chance to see a real gain:

```
people per version = 7.85 x (p1 x (1 - p1) + p2 x (1 - p2)) / (p2 - p1)^2
```

**Worked example.** 3 % sign up today, and 4 % would be worth the work. 1,500 people a week reach the page.

```
p1 = 0.03   0.03 x 0.97 = 0.0291
p2 = 0.04   0.04 x 0.96 = 0.0384
7.85 x (0.0291 + 0.0384) / 0.01^2 = 5,299 per version  (5,298 with unrounded numbers)
both versions: about 10,600 people = 7.1 weeks -> plan 8 full weeks
```

The size of the effect decides most. The same page needs 746 people per version to see 3 % become 6 %, and 53,208 to see 3 % become 3.3 %. Half the effect needs about four times the people.

### 4. Split

- Decide on the server, from a stable id: the account id, or a random id in a first-party cookie. Never per page view. The same person must see the same version on every visit and in the emails that follow.
- **Put the test name into the hash.** `hash(userId) % 2` in two tests gives the same people version B in both, and you can never tell which change worked.
- **Use a well mixed hash.** A name in front does not help with simple ones: the last bit of FNV-1a is only the parity of the bytes, so two tests agree for all ids or for none.

```js
import { createHash } from 'node:crypto'
const version = (test, id) => createHash('sha256').update(`${test}:${id}`).digest()[0] < 128 ? 'A' : 'B'
```

- Two tests at once: run 10,000 made-up ids through both. They must agree for about 50 %. Two changes to the same element still never run together.
- **Record the person at the moment they could first see the difference**, in both versions, with the same code. Counting everybody who opened the site hides the effect; recording B later than A breaks the comparison.
- Check that no cache or CDN stores one version and serves it to all. This is the usual reason for 95 % in one group.
- Choosing the version in the browser makes the page jump and favours the old version. Avoid it.
- On pages that search engines read: no different treatment of crawlers, a canonical to the original when versions have their own address, 302 and not 301, and remove the test when it ends ([Google's rules for tests](https://developers.google.com/search/docs/crawling-indexing/website-testing), checked 2026-12-31).
- A consent rule can cover a test cookie: `skill:privacy-and-legal`.

### 5. While it runs

On day one check only the machinery: both versions work on a phone, events arrive, sizes are near half and half. Then leave it. Do not change either version, the split or the traffic source; any of these starts a new test.

**Looking is allowed, stopping is not.** Two equal versions with the numbers above, looked at 14 times and stopped at the first "significant" moment, gave a false winner in about 21 of 100 simulated tests, against about 5 when read once at the end. Repeat it with `node scripts/ab.mjs peek --base 3 --people 5300 --looks 14`. Stop early only for harm: errors, broken payment, a guard number that falls hard. A tool that calls itself sequential or "always valid" may be read early; a plain p-value may not.

### 6. Read it once

`node scripts/ab.mjs read --a 5300,159 --b 5310,214` (people, conversions), in this order:

1. **Group sizes.** The script stops when a 50/50 split is that uneven by chance less than once in 1,000 times. Look for a redirect that loses people, bots, a cache, or events missing in one version. Never repair it by weighting.
2. **Was the planned number reached?** If not, there is no result yet.
3. **The range, not the single number.** The example gives 3.00 % against 4.03 %, a gain between 0.33 and 1.73 points. Say the range: the real gain is likely smaller than the lucky-looking middle.
4. **Guard numbers.**
5. Groups such as "phone only" or "from Germany" are ideas for the next test, never the result. Among 20 groups one looks significant by chance.

| Result | Do |
|---|---|
| Whole range above zero, guards fine | Ship B, remove A and the split code |
| Range includes zero | "No difference found", not "they are equal". Keep the simpler one |
| Whole range below zero | Keep A, write down what was learned |

## Too little traffic

Say it plainly, with the weeks from the script, and choose one:

1. **A bolder change.** A new offer or a new first screen can move a lot; a button colour cannot.
2. **An earlier step with a higher rate**, only when it truly leads to money. From 20 % to 30 % needs 291 people per version.
3. **Five people using the page** while you watch, plus the last ten buyers asked why they bought.
4. **Ship it and compare before with after**: same length, same weekdays, same traffic sources, date written down. Call it a hint. Season, a mention somewhere or an ad can explain it as well.

Do not lower the bar to 80 % certainty in silence, add up unlike pages, or let it run "until something shows".

## Testing a price

Different prices for the same thing at the same time can make customers angry and touch consumer law; personalised prices must be disclosed in some places. Ask the user before it, and check the rules of their market. Safer: test the packages, the order or the wording, or change the price for all new customers from one date. The version must be stored and used at checkout too, or the page shows one price and the payment another (`skill:pricing-page`).

## Report

*Question, dates, people and conversions per version, group size check, difference with its range, guard numbers, decision, what is removed.* Keep it in the project, lost tests too, so that nobody runs it again next year.

## Done when

- [ ] The plan with main number, smallest useful gain, number of people and end date was written before the start
- [ ] The number of people comes from a calculation shown to the user
- [ ] Same person, same version was tested; two parallel tests agree for about half of the ids
- [ ] The result was read after the planned end, group sizes first, and reported as a range
- [ ] The losing version and the split code are gone, or the test was refused with a better way forward
