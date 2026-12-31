---
name: cost-control
description: "Use when hosting, cloud, API, AI, email or software bills are too high, grew suddenly or cannot be explained, when somebody asks 'what does this cost per customer', 'can a bot run up my bill', 'how do I set a spending limit', wants to cut running costs, or before launching something that calls a paid service."
---

# Cost control

There are two different problems: a bill that is too high, and a bill that has no upper end. The second can end a small business in one night, so look at it first, even if nobody asked.

## Steps

1. **Find what has no upper end** (next section) and close it.
2. **List all costs from the bank or card statement**, not from memory or the cloud console. Memory forgets yearly payments, trials that became plans, and accounts of people who left. Turn everything into cost per month.
3. **Sort each line**: fixed, grows with customers, grows with visitors or bots, nobody knows. The last kind comes first.
4. **If a bill has grown, find the line and the day** before you advise. Group by service, then by day. Lay visits, orders and deploys beside it.
5. **Propose cuts in the order below**, with the saving per month, the work and the risk. Ask before you cancel, delete or make anything smaller.
6. **Check on the next bill.** A saving is real when it is on the invoice.

## What has no upper end

| Where | How it goes wrong |
|---|---|
| A page without login that calls a paid API (AI text, maps, translation, address search) | A script calls it all night |
| Codes by text message | Fraudsters request codes for expensive numbers and share in the fee. Allow only countries you sell to |
| A job or webhook that starts itself again | Each run causes another. Test tools do not show it |
| Tries again without a limit | A fault at the provider multiplies your calls |
| Files served straight from storage | One linked video, charged by traffic |
| Picture resizing by address | Every width in the address is a new paid picture. Allow a fixed list |
| Logs at "debug" level | The logs cost more than the server |
| Automatic growth without a maximum | It serves bots with the same care as customers |

**Work out the worst case**, using the limits now in force: allowed requests per hour x 24 x price per request. If there is no limit, write "no limit", not a guess.

**An alert is not a brake.** Cloud budgets mostly only send a message, and late. AWS says that budget data is renewed up to three times a day and that costs can go on before the notice comes ([page](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)). Google Cloud says that an alerts-only budget does not cap spending; some services can have a real spend cap ([page](https://docs.cloud.google.com/billing/docs/how-to/budgets), both checked 2026-12-31). So use three layers:

1. A hard limit at the provider, or prepaid credit without automatic top-up.
2. A limit in your own code, per visitor, per account **and** for the whole app per day. Limits per address alone do not hold: attackers have many. Count **before** the call, on the server, in a store that all copies share.
3. An alert at half of the normal month, if it comes before the middle of the month.

Decide what the visitor sees when the limit is reached. And tell the user the price of a hard stop: on a very good day it stops real customers, too. See `skill:spam-and-abuse`.

## Why did it grow?

| Bill against use | Look for |
|---|---|
| Both grew equally | Healthy. Look at cost per customer instead |
| Bill grew, use did not | A new version, bots, a loop, logs, a trial or discount that ended, a price change |
| Jump on one day | What was released or switched on that day |
| Slow, steady growth | Things that are never deleted: snapshots, old builds, logs, uploads |
| Use grew, sales did not | Bots, or a free plan that is too generous (`skill:pricing-model`) |

Do not buy a one-year commitment to repair an unexplained rise. It fixes the waste in place.

## Where to cut, in this order

1. **Unused**: disks without a server, test systems, fixed addresses, seats of people who left, two tools for one job. Look at the last use, and ask who needs it once a year.
2. **Never cleaned up**: set an end date for logs, snapshots and builds. Check first that the rule does not touch backups.
3. **Doing less**: store results, group calls, smaller pictures, a cheaper model or plan for simple tasks. Compare quality on real examples before and after.
4. **Too large**: look at the **peak** of memory and processor over at least a full month, with the monthly job, the nightly backup and a deploy in it. The average misleads. Keep room above the peak and know the way back up.
5. **Commitment and discounts**: only for what has been steady for some months and will stay.
6. **Moving to another provider**: last. Count the hours, the fee for taking data out, and the risk. For a small bill it rarely pays.

**Do not cut:** backups, domain renewal, monitoring, security updates, the mail service for receipts. The saving is small, the loss is not.

Before you delete: a disk "without a server" may be the only copy of something. Take a snapshot, write the date on it, wait a month. Before you cancel software: export the data, and ask whether other systems, single sign-on or DNS depend on it. Remove the DNS record first (`skill:domain-and-dns`).

## Cost per customer

*Costs that grow with use, divided by paying customers*, beside what one pays after payment fees and tax. Then the same for the heaviest customer: one of them can cost more than ten others bring in. If you cannot assign costs, store account, call and amount with each paid call from now on. Do not estimate it from the average.

And count time: an hour a month spent on running a cheap server is a cost. For a bill of a few coffees the best advice may be to leave it alone. Say so.

## Report

*Without an upper end:* what, worst case, the limit set. *Table:* cost, per month, kind, owner, what for, proposal. *Saving:* safe / needs a decision. *Not seen:* accounts you had no access to.

Prices come from the provider's page on the day, with the link and date. Never from memory.

## Done when

- [ ] Everything that calls a paid service has a hard limit, and it was tested by reaching it with a low value
- [ ] Every line of the bank statement has an owner and a purpose
- [ ] A rise is explained by a line, a day and a reason, or is called unexplained
- [ ] Nothing was cancelled, deleted or bought without a yes
- [ ] A date is set to compare the next bill
