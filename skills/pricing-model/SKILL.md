---
name: pricing-model
description: "Use when someone asks 'how much should I charge', 'subscription or one-time', 'should there be a free plan or trial', wants plans, credits, a lifetime deal or a commission, plans to raise prices, or earns too little per sale. This is the decision on price and model. For the page that shows prices use skill:pricing-page, for charging cards skill:payments."
---

# Pricing model

Decide in this order: **what is charged for, how often, then how much**. Most people start with the number and copy the shape from others. A wrong number is changed in an hour. A wrong shape (a flat price on costs that grow, a subscription for something needed once) means new contracts for everyone.

## Steps

1. **Collect the facts**, and mark what is guessed: who pays, what they use now and what that costs them (`skill:competitor-research`, `skill:customer-interviews`), what one more customer costs the user, how often the thing is needed.
2. **Choose what is charged for** (the unit).
3. **Choose the rhythm** from the table.
4. **Work out the floor**: what is left per sale. Stop here if it is not clearly above zero.
5. **Set the start price** and the plans.
6. **Settle tax and rules** for the countries sold to.
7. **Write the output**, with the date and number for the next look.

## The unit

A good unit grows when the customer gets more value, can be foreseen by them, and is easy to count. Check it against misuse: price per user leads to shared logins if the value does not come from each person using it. Price per item punishes the very use that makes them stay. If the customer cannot say in advance what next month costs, add a cap or a warning.

## The rhythm

| True for the product | Model | Fails when |
|---|---|---|
| Needed once, then done | One-time price | Support or running costs go on for years |
| Used again each month, value keeps coming | Subscription | Used twice a year: they cancel and feel cheated |
| Each use costs real money | Credits, or a base price with an included amount | It is called "unlimited" |
| It earns the customer money that can be measured | Share of each sale | They can finish the deal without you |
| Big setup, then little | Setup price plus a small running price | The setup is given away to win the deal |
| Every case is different | Quote, with a public "from" price | It hides that nobody has decided |

One model at the start. Mixed models can wait until customers ask for them.

## The floor

```
left per sale = price
              - sales tax or VAT, if the price includes it
              - percentage fee x price - fixed fee per charge
              - cost of delivery and use, for a HEAVY customer
              - support time x hourly value
              - refunds and failed payments, averaged
```

- **The fixed fee eats small charges.** With an *assumed* 20% tax included and 3% + 0.30 per charge, 5.00 a month leaves 3.72. Twelve of those leave 44.60. One payment of 50.00 a year leaves 39.87: the customer pays 17% less, the seller keeps only 11% less, and has it up front. Do this sum with the real fees from the provider's price page, including extras for foreign cards, currency and subscriptions.
- Calculate the heavy customer, not the average. One can cost more than ten bring in. If the worst case loses money, set a limit before launch, as taking away "unlimited" later feels like a broken promise.
- **Lifetime deal:** income once, costs without end. Accept it only with a fixed number of deals, limits on use, and a sum that still works in year three.
- **Commission:** on a refund, is the fee from the payment provider returned? Read the provider's page. Often it is not.

## The number

1. **Upper edge:** what the problem costs the customer now, in money and hours. **Lower edge:** the floor. Next to it: what the alternatives cost for this buyer's case.
2. Start in the upper half of what is defensible. Lowering a price is easy and raising it is not. A very low price also attracts buyers who need the most help.
3. Say the price aloud to the next ten serious buyers, and change it between groups of buyers, never for one person who comes back. As a rule of thumb: nobody hesitates, too low. Some hesitate and buy: about right. All leave *because of the price*: ask what they compared it with, and try a smaller offer before a lower price.
4. With few sales, a split test of prices says nothing for months. Do not suggest one. Use before and after, plus the talks.

**Plans:** one plan, or two when there are two kinds of buyer you can name. A third plan needs a real buyer too. Split by who they are (one person, a team), not by hiding the thing that makes the product work.

**Free plan or trial:** a trial if value shows within days. A free plan only if free users cost nearly nothing *and* bring others or grow into payers. If neither is true, offer a refund instead. A trial that asks for a card must say before the click when and how much is charged, and remind before it.

## Tax and rules

Do not state a tax rate or duty from memory. Tell the user to confirm with an accountant. Starting points, checked 2026-12-31:

- **EU consumers see the full price**, taxes and charges included, before they buy: [Your Europe](https://europa.eu/youreurope/citizens/consumers/shopping/pricing-payments/index_en.htm).
- **VAT across EU borders:** a common threshold of 10,000 euros a year for digital services and distance sales of goods. Above it, the tax of the customer's country applies: [EU One Stop Shop](https://vat-one-stop-shop.ec.europa.eu/index_en). Sellers from outside the EU must check whether it covers them at all.
- **"Was 50, now 30" in the EU** has to refer to the lowest price of the last 30 days or longer: [Directive 98/6, article 6a](https://eur-lex.europa.eu/eli/dir/1998/6/2022-05-28/eng). A price that is always reduced is not a reduction.
- **Withdrawal function in the EU:** where a consumer has the right to withdraw from an online purchase, the site itself must offer a way to do it, since 19 June 2026: [Directive 2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj). Read the national rule.
- **Subscriptions:** renewal, notice and cancelling have rules in many countries and US states, and they change. Safe in any place: total and renewal date before the click, cancelling as easy as buying.
- **Who is the seller?** A payment provider only moves money, and tax stays with the user. A *merchant of record* sells in its own name, handles sales tax and takes more. For one person selling downloads to many countries this is often worth its price. Compare both in the floor sum.

## Changing prices later

New customers first. Existing ones keep their price until it is shown that the new one works. Then read the terms and the notice period, tell them early with date, amount and reason, and let them leave without a penalty. Never change what a running subscription charges by editing the old price: make a new one, so that you can go back. Count cancellations for one full billing period before you judge.

## Output

```
Charged for:   unit, and why it follows the value
Model:         rhythm, plans (who each is for), limits
Price:         amount, currency, tax included or not
Left per sale: normal customer / heavy customer, each assumption marked
Compared with: what the buyer pays now, source and date
Not decided:   tax questions for the accountant
Look again:    after <n> buyers or on <date>, and what would change it
```

Give one recommendation. A menu of three equal options leaves the work with the user.

## Done when

- [ ] What is left per sale was calculated for a normal and a heavy customer
- [ ] Fees come from the provider's page of today, or are marked as assumed
- [ ] Nothing with a cost per use is sold as unlimited
- [ ] The tax question is answered by an official source, or is listed as open
- [ ] There is one price, one model and a date for the next look
