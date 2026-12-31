---
name: pricing-page
description: "Use when someone builds or changes a pricing page, plans, a price table, monthly and yearly prices, discounts or a free trial offer, or says 'users but nobody pays', 'people leave at the checkout', 'the price is different at checkout', 'which plan should be highlighted' or 'show prices in other currencies'."
---

# Pricing page

The page has two jobs: help a buyer pick a plan in under a minute, and **say exactly what will be charged**. Agents spend their time on the first and break the second: the page shows one price, the checkout another. What the price should be is not decided here, that is `skill:pricing-model`.

## Steps

### 1. Find out why people do not pay

Get the counts: used the product, saw the prices, chose a plan, started payment, paid.

| The biggest loss | Look at |
|---|---|
| Few users ever see a price | They do not reach a point where they need more. `skill:onboarding`, or the free plan gives all they need |
| Saw it, chose nothing | Plans unclear, wrong limit, no trust. This page |
| Chose, left at checkout | A surprise: tax, fees, yearly sum, card for a "free" trial, forced account. Step 3 |
| Tried to pay, failed | `skill:payments`: declined cards, missing payment method, an error. Read the payment provider's log before you touch the design |

Fewer than about 20 people at a step: do not read a rate from it, ask those people.

### 2. One source for the price

**Search the whole project for every price first**: page, checkout, emails, terms, structured data, help texts, app stores, pictures. Then make one place the truth, normally the price object at the payment provider or one config, and let everything else read it.

- The server chooses the amount from a plan id. An amount sent by the browser can be changed by the buyer.
- Money is stored in the smallest unit as a whole number. Some currencies have no cents: use the provider's list.
- A price shown from a cache for a day while the checkout is new is a wrong price. Change both together.
- **Existing customers keep their price** unless the owner decides otherwise and tells them in time. A new price is a new price object, not an edit of the old one.
- A price test must carry the version into the checkout, the invoice and the renewal.

### 3. The same number up to the receipt

Walk through it for each plan, monthly and yearly, in each currency, in test mode, and fill in this table:

| Plan, period, country | Page | Checkout | Charged | Receipt | Renewal |
|---|---|---|---|---|---|

A difference in any row is the first thing to repair. The usual causes:

- **Tax.** 29 on the page and 34.51 at checkout is 19 % VAT. For consumers in the EU the price must [include taxes and charges](https://europa.eu/youreurope/citizens/consumers/shopping/pricing-payments/index_en.htm) (checked 2026-12-31). In the US sales tax is commonly added later. Business buyers often expect prices without tax: say "excl. VAT" beside the number.
- **Yearly plan shown per month.** "$8 a month" and then 96 at once. Write both together: "$8 a month, billed $96 once a year".
- **"20 % off" that is not.** Calculate it: monthly 19 is 228 a year; 20 % off is 182.40. If you sell 190, say "2 months free", which is true, or "save 38".
- Rounded currencies: the page converts with today's rate, the checkout uses a fixed price. Set a fixed price per currency, do not convert live.
- Required fees shown at the end. Put them into the price. Rules differ by country and product: in the US, for example, there is a [fee rule for event tickets and short stays](https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions) (checked 2026-12-31).
- Extras that are already ticked.

### 4. Plans that can be chosen

- **Each plan begins with whom it is for**: "For one person", "For a team that needs roles". Names like Silver and Gold explain nothing.
- Three plans at most to begin with; with one product, one price is fine. An "Enterprise, contact us" column only if somebody answers.
- **Plans differ by one thing that grows with the customer's gain** (projects, seats, orders). Show it first, in the customer's unit: nobody knows how many "credits" they need. Say what happens at the limit: stop, extra cost, or a warning.
- A table row that is the same in every plan is not a difference. Move it to "All plans include".
- **Read every line against the code.** Tables often promise functions that are planned, or limits nobody enforces. "Unlimited" with a hidden limit is false.
- "Most popular" is a claim. Without sales figures write "Our suggestion for teams under 10", with the reason.

### 5. Answer the money questions next to the button

When am I charged, and how much? Does it renew by itself? How do I cancel, and what happens to my data? Is there a refund? Is a card needed for the trial, and what is charged on which day? Which payment ways? Do I get an invoice with my company data?

Each answer must match the terms and the real behaviour: cancel a test account and look. A trial that turns into a paid plan says the date and the sum at the button, not only in the terms.

### 6. Rules to look up, not to guess

Take the markets from the user, read the official page, write source and date. Known points as of 2026-12-31:

- **EU, price cuts:** the old price must be the [lowest price of the last 30 days](https://europa.eu/youreurope/citizens/consumers/unfair-treatment/unfair-pricing/index_en.htm).
- **EU, online contracts with consumers:** where a right to withdraw exists, a clearly visible function to withdraw online is required [since 19 June 2026](https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng). National laws add detail.
- **EU, personal prices:** if software sets the price for this person, the buyer must be told ([Commission, consumer rights](https://commission.europa.eu/law/law-topic/consumer-protection-law/consumer-contract-law/consumer-rights-directive_en)).
- **US, subscriptions:** clear terms before payment, clear consent and a [simple way to stop](https://www.law.cornell.edu/uscode/text/15/8403). A stricter federal rule was struck down in 2025 and work on a new one has begun, so read the current state; several states have their own laws.

This is a list of what to check, not legal advice. Say so. More in `skill:privacy-and-legal`.

### 7. Honest pressure only

No old price that was never asked, no countdown that restarts, no "only today" each day, no cancel button hidden behind an email. Alternatives that work and are true: an introductory price with a real end date, a price kept for early customers, a yearly plan with the sum saved.

## Report

*Where buyers are lost, with counts. The table from step 3 with every difference. The new plans and texts. Points where the owner must decide (tax display, refund, old customers). Rules read, with links and dates.*

Ask before you change a live price, create prices at the provider or tell customers.

## Done when

- [ ] Every plan and period was bought in test mode; page, checkout, charge and receipt show the same sum
- [ ] All prices come from one place, and a search finds no old number elsewhere
- [ ] A yearly plan shows the sum charged at once; discounts were calculated
- [ ] Each promised function and limit was found in the product
- [ ] Cancelling was tried and does what the page says
- [ ] Existing customers' prices did not change by accident
