---
name: testing
description: "Use when code needs tests or a change must be proven: 'write tests', 'is it safe to change this', 'we have no tests', 'the tests are red', 'the test fails sometimes', 'it broke again', before going live, or after a bug was repaired and must not come back."
---

# Testing

A test is worth its keep when it fails for a fault that would hurt a customer, and stays quiet otherwise. Agents write many tests that can never fail. Fewer tests, chosen by damage, each one seen red once.

## Steps

1. **Run what exists first** and write down the result. Tests that were red before you came are not your fault, but they must be named.
2. **List what can hurt**, in this order: wrong amount or double payment, somebody sees another customer's data, data lost or overwritten, the main path is broken (find, sign up, buy), a message goes to the wrong person. Then everything else.
3. **Choose the lowest level that can show the fault** (table below).
4. **Write the test, then see it fail.** For a bug: write it before the repair and see it red for the right reason. For existing code: break the line on purpose, see red, put it back. A test that stays green when the code is broken gets deleted.
5. **Run it alone, then all of them, then all in random order.** Alone and together must agree.
6. **Report:** the command, the numbers, what is not covered.

| What to prove | Level |
|---|---|
| Rules and sums: price, tax, discount, dates, permissions | Direct test of the function, with a table of cases |
| "User A cannot open the order of user B" | Request against the real route with a real test database. A test of the check function misses the route that forgot to call it |
| Queries, unique rules, migrations | Real database of the same kind and version. A lighter replacement behaves differently exactly where it matters |
| The path that earns money | Browser test. Three to seven for the whole product. More become slow, and then nobody trusts them |
| Text, spacing, look | No test. Look at a screenshot |

## Never point tests at real data

Tests delete and create rows. In the setup file, before anything else, refuse to run unless the database is clearly a test one:

```js
const url = new URL(process.env.DATABASE_URL)
if (!['localhost', '127.0.0.1'].includes(url.hostname) || !url.pathname.endsWith('_test'))
  throw new Error('Tests need a local database whose name ends in _test')
```

If your CI reaches the database under another host name, add that exact name to the list. Do not drop the check.

The same for mail and payment: a local catcher and the provider's test mode. Copying real customers into a test database is a data protection problem (`skill:privacy-and-legal`). Make people up, at `example.com`.

## Tests that prove nothing

- **It repeats the code.** The expected value is calculated by the same formula. Write the number: `expect(total).toBe(1190)`.
- **It mocks your own code** and then checks that the mock was called. Replace only what you do not own: payment, mail, the clock, chance.
- **It checks only that nothing crashed** ("status 200", "is defined"). Check what the customer gets, and what is stored.
- **The mock answers what you wish.** Record a real answer from the provider's test mode, including a refusal and a timeout.
- **A snapshot of a whole page.** It breaks on every change and gets accepted without reading.
- **Only the sunny case.** For each rule: none, one, the exact limit, one over it, twice at the same time.

## When a test is red

Decide first who is right, by the intended behaviour and not by what is less work:

- **The code is wrong:** repair the code.
- **The behaviour changed on purpose:** change the test and say which behaviour changed.
- **You cannot tell:** ask, with both versions in one sentence each.

Never loosen a check, skip or delete a test to get a green run without saying so in the report. Going live with a red test is the user's decision, with the risk named.

## Tests that fail sometimes

A retry turns a fault into silence, and the fault may be real: two things at once is what customers do too. Run the one test 50 times, then look in this order:

1. Fixed waiting time (`sleep`). Wait for the visible result instead, with an assertion that retries by itself ([Playwright explains it](https://playwright.dev/docs/best-practices), checked 2026-12-31).
2. Shared data. Each test makes its own user with a random address.
3. Order. It only passes after another one.
4. The clock: midnight, end of the month, change to summer time, the time zone of the server. Set the time in the test.
5. The code really has a race. Then the test was right.

Not solved today: take it out of the blocking run, with a date and a name. One flaky test left in place teaches everybody to ignore red.

## How much is enough

No coverage number as a goal: it is reached fastest with tests that check nothing. Use coverage only to find files about money and access that no test touches. A page that changes weekly and earns nothing needs no test. A one-page site needs a link check and somebody who sends the contact form.

Outside the tests, after a release: do the main path once on the live site, and `skill:monitoring` from then on.

## Done when

- [ ] Money, access to other people's data and the main path each have a test, or the gap is named
- [ ] Every new test was seen red once, and you can say how
- [ ] The tests cannot reach real data, real mail or real payments
- [ ] The full run was done after the last change, with its result in numbers
- [ ] No test was skipped, loosened or deleted silently
