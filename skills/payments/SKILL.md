---
name: payments
description: "Use when adding or repairing checkout, subscriptions, webhooks, refunds, trials, coupons or plan changes, before the first real payment, or when someone 'paid but got nothing', 'was charged twice', 'still has access after a refund', 'got the wrong plan' or a webhook fails."
---

# Payments

Money happens at the payment provider. Your database only holds a copy, and the copy goes wrong when messages arrive twice, late, in the wrong order or not at all. Build so that the copy can always be repaired from the original.

## Steps

1. **Read the code from click to access** and write the path down: who sets the price, what creates the checkout, what grants access, what takes it away. Name the provider and the version of its API.
2. **Ask for the policy** if it is not written anywhere (table "Decide with the owner"). These are business decisions. Do not choose them silently.
3. **Fix in this order:** wrong amount or plan, paid without access, access without payment, double charge, everything else.
4. **Run the test list** in the provider's test mode.
5. **Ask before going live**, before any refund and before anything that charges a card. Never enter or ask for real card data.

## The four rules

**1. The server sets the price.** The browser sends a product or plan id from a list you allow, never an amount. Also check quantity (negative, zero, 0.001), coupon and currency.

**2. What was paid decides what is given.** Not the button, not the address of the success page, not "the plan the user chose last". Between checkout and payment people open a second tab and choose another plan. Read the paid line items from the provider and map the price id to the plan. An unknown price id is an alarm, never a default plan.

**3. The success page grants nothing by itself.** Anybody can open `/success?plan=pro`, and some people pay and close the browser. The page may call the same grant function with the checkout id, the function asks the provider. The webhook does it in any case.

**4. Access is one function.** `syncAccess(id)`, with the id of the order or subscription: read the current state from the provider, write it to the database. The webhook, the success page and the nightly check all call it. This also solves the order problem: you do not apply the message, you use it as a reason to look. Let only one run at a time per subscription (a row lock), or an older answer is written last.

## The webhook

```
read the raw body            // parsed and printed again, the signature fails
verify signature and time
insert event id, unique, status = pending   // already there: the worker has it, answer 200
answer 200 only now
worker: syncAccess(...), then status = done, in one transaction
worker fails: stays pending, is tried again, alarm after the last try
```

| Fault | What happens |
|---|---|
| Event marked as done **before** the work | The work fails once, every repeat is skipped, the customer paid and has nothing |
| Look for the id, then insert it | Two copies arrive together, both find nothing, both run. Use a unique index and let the insert decide |
| Only the event id is checked | Two different events can describe the same payment. Make the grant itself repeatable: "set plan until date", never "add 30 days" |
| Answer 200 on an error, "to stop the retries" | The provider believes you. The payment is lost |
| Order taken for granted | "Updated" can arrive before "created", an old "failed" after a new "paid" |
| Route behind login, CSRF check, redirect or bot protection | Works on your computer, never arrives on live |
| Secret of the test endpoint used on live | Every signature fails, only the provider's dashboard shows it |

Example of one provider's promises: Stripe repeats for up to three days in live mode, does not guarantee the order, may send an event twice, and says not to sort by the created time: [webhooks](https://docs.stripe.com/webhooks) (checked 2026-12-31). For another provider read the same four points on its page.

**Paid later.** With bank transfers and direct debits "checkout completed" does not mean "paid". Check the payment status and wait for the later message: [fulfilment](https://docs.stripe.com/checkout/fulfillment) (checked 2026-12-31).

**Your own calls out.** When creating a charge times out, you do not know if it worked. Send an idempotency key made from the **order**, and save it before the call. A new random key per try means two charges. Keys expire, so after a day look at the provider first.

**Double click.** Disable the button and also reuse an open checkout of that order. For subscriptions check for a running one first, or the customer has two.

## Decide with the owner

| Question | Common choice, say why if you take it |
|---|---|
| Renewal fails | Keep access while the provider retries, for some days, with a mail and a link to change the card. An expired card is not a wish to leave |
| Cancel | Access until the end of the paid time |
| Full refund | Access ends. Partial refund: access stays |
| Dispute | Stop access, collect proof, answer before the deadline |
| Downgrade below used amounts | Keep the data, block new items. Never delete |
| Price change | Existing customers keep the old price until they are told and the law allows it |

## Often forgotten

- Amounts as whole cents in the database. Some currencies have no cents, some have three digits: use the provider's rule.
- Test and live ids side by side in one database. Store the mode with each record, or a test customer gets a live error.
- Free trial: one per person is hard, one per account is easy. Count on repeat trials and keep the cost of a trial low.
- VAT and sales tax: ask who is the seller on the invoice. A "merchant of record" handles the tax, a plain payment provider mostly does not. This needs an accountant.
- Card fields: use the provider's page or fields, so that card numbers never touch your server. With embedded fields, scripts on your page still matter: [PCI FAQ 1588](https://www.pcisecuritystandards.org/faqs/1588/) (checked 2026-12-31).
- Deleting a user must cancel the subscription first.

## The nightly check

Compare both sides once a day: paid at the provider without access here, access here without payment there, events pending for more than an hour. Report the differences to a person. Repair the first group automatically, ask before you take access away. This finds the faults that nobody thought of.

## Test list

Normal payment · browser closed right after paying · card refused, then a good card · payment that needs a bank confirmation · the same event sent twice at the same time · "updated" before "created" · webhook switched off for ten minutes, then on · second tab with another plan · full and partial refund · renewal that fails · cancel, then buy again.

After going live: one real purchase by the owner with a real card, then the refund. Test mode does not prove the live keys, the live webhook or the live prices.

## Report

One table: case, what should happen, what happened, proof (event id or test name). Then the policy as decided, and what is open. If one of the test cases could not be run, write "not tested".

## Done when

- [ ] No amount and no plan name from the browser is trusted anywhere
- [ ] Every case of the test list has a result
- [ ] A failed webhook is tried again and somebody hears about it
- [ ] The nightly check ran once and its differences were explained
- [ ] The owner confirmed the policy and made one real purchase

Card testing and fake orders are in `skill:spam-and-abuse`, how the plans are shown in `skill:pricing-page`.
