# An API others can rely on

## What it does

Plans the way other programs talk to your service: your mobile app, your partners, your customers' own software. The aim is that nothing breaks for them when you change something.

## When to use it

- Customers ask "do you have an API?"
- You build a mobile app for your service.
- A partner wants to be told automatically when something happens.
- You want to rename or remove something that others already use.

## How to ask

> Our customers want to create invoices from their own programs. Design a small API for that and show me three example calls first.

> We must rename a field. Who will this break, and how do we do it safely?

## What you get

Example calls you can read before anything is built, then the interface, its documentation, and tests that run the examples. For changes: a plan with who is affected and by when.

## Check it yourself

- Let a developer who does not know your product make the first call with only the documentation. Watch where they stop.
- Send the same order twice. There must be one order.
- With the key of one test customer, ask for the invoice of another. The answer must be "not found".

Maybe you do not need an API yet. If two customers want their data once a month, an export button is cheaper for everybody.
