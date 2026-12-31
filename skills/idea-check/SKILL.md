---
name: idea-check
description: "Use when someone has an idea for a website, app, shop or service and asks 'is this a good idea', 'would people pay for this', 'should I build it', 'rate my idea', or wants to validate it, test demand, set up a waitlist or a pre-sale, or read the result of such a test, before the real product is built."
---

# Idea check

Your opinion of the idea is not evidence, and neither is praise from the user's friends. Find the one belief that would sink the idea if it is wrong, test that belief as cheaply as possible, and write down the number that means "stop" **before** the test runs. After the result is in, everybody finds a reason to go on.

## Steps

1. **Write the claim in one line** and show it to the user:
   *[A narrow group] has [a problem] when [a moment], today does [the workaround], and would pay [amount] for [the result].*
   Mark each part as **seen** (somebody did it), **told** (somebody said it) or **guessed**. Do not fill a gap with your own guess unmarked.
2. **Look for a quick stop**, in this order, because each costs minutes and a test costs days:
   - *Allowed?* Health, money, children, food, transport and legal advice often need a licence. Name the authority to ask. Do not decide it yourself.
   - *Reachable?* Name the exact place where 50 of these people can be reached this month: a forum, an association, a street. "Social media" is not a place. No place: narrow the group.
   - *Does the money work?* See the sum below.
   - *Is there a workaround?* If nobody spends time or money on the problem now, that is the strongest warning there is. "No competitors" usually means this, and not an open market. Use `skill:competitor-research`.
3. **Pick the riskiest belief**: likely to be wrong *and* fatal if wrong. One only. For a two-sided service it is nearly always the side that is harder to get. For a subscription it is month three, not month one.
4. **Choose the test** from the table and set two lines in advance: *go at* and *stop at*. Everything between means "change one thing, test once more". Also fix the end: a date or a number of people, whichever comes first.
5. **Run it.** Ask the user before you publish a page, message anybody, spend on ads or take money.
6. **Give the verdict** in the output shape below.

## The money sum

`customers needed = income wanted per month / what is left per customer per month`
`visitors needed per month = new customers needed per month / share that buys`

Nobody knows the share that buys before the test. Do the sum at 1 in 100 and at 1 in 1000 and ask: can this group supply that many visitors, every month? A 5-a-month tool for a rare problem often fails here, with no test needed. For subscriptions, new customers must also replace those who leave.

## Which test

| The doubt | Test | Counts as a yes |
|---|---|---|
| Is the problem real and frequent? | `skill:customer-interviews` | They already tried to solve it and can describe the last time |
| Will they pay? | Offer it now: a pre-order, a deposit, a signed order | Money or a signature. An email address is only interest |
| Does our way solve it? | Do it by hand for 3 to 5 people, and charge | They come back or send somebody |
| Can we supply it? (two-sided, handmade, local) | Win 5 suppliers before one buyer page exists | They agree to terms and dates |
| Can it be built? | The hardest part alone, ugly | It works on real input, not on a demo file |
| Do they understand the offer? | One page, sent to people from the reachable place | They do the one action on the page |

Strength of evidence, from weak to strong: likes, "I would use it", an email address, an hour of their time, access to their data or colleagues, money, money a second time. **Only compare evidence of the same strength.** 200 emails do not add up to one payment.

## Small numbers

- **Zero yes from n people** still fits a true share of up to about 3/n. So 0 of 60 visitors does not rule out 1 in 25, and 0 of 300 does rule out much more than 1 in 100. To test whether at least 1 in 50 buys, plan for 150 suitable visitors.
- 2 of 40 and 4 of 40 are the same result. Do not pick a winner from it.
- Before blaming the idea, check who came. Visitors from a startup forum say nothing about dentists. Bots and the user's friends do not count.
- A failed page can be a failed headline. Change the message once. A second failure with the right people counts against the idea.

## Pre-sales and "coming soon" pages

- Say plainly that it does not exist yet, when it should, and how the refund works. A buy button that ends in "sorry, not ready" is acceptable only if no card data was entered, and it burns trust each time.
- Do not build a pre-order on a card hold. Holds end after days, often 7 for online card payments: [Stripe on holds](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method), checked 2026-12-31. Charge and refund, or save the card with permission and charge later.
- Goods sold in the US have rules on shipping dates, delays and refunds: [FTC guide](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule), checked 2026-12-31. Other countries have their own. Read the local consumer authority first.
- Keep the pre-sale money untouched until delivery. If it must be spent to build the thing, the user can no longer refund. Say so.

## Output

```
Claim:          one line, each part marked seen / told / guessed
Riskiest:       one belief, and why it is fatal
Test:           what, with whom, where, cost, end date
Go at / stop at: two numbers, written before the start
Result:         counts, not percentages, when under 100 people
Verdict:        go | change <one thing> | stop | not known yet
```

"Not known yet" is an honest verdict. "Promising" is not one. On **stop**, say what was learned that another idea can use. On **go**, continue with `skill:pricing-model` or `skill:product-plan`.

If the user wants to build anyway, for fun or to learn, that is a good reason. Say once which belief is untested, then help.

## Done when

- [ ] Each part of the claim is marked seen, told or guessed
- [ ] There is one riskiest belief and one test, not a list of ten
- [ ] Go and stop numbers were written before the test started
- [ ] No market size, demand figure or score was made up
- [ ] The verdict rests on what people did, and says how many
