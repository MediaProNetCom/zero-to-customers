# Decide what your database must remember

## What it does

Plans which things your app stores and how they belong together. It gives most attention to choices that are hard to change later: who owns the data, what may exist only once, what must stay as it was, and what happens when somebody deletes an account.

## When to use it

- Before you build an app, a shop or a booking system.
- A customer wants to add colleagues, and your app knows only single users.
- Old invoices show new prices, or things appear twice.

## How to ask

> Plan the data for a room booking app for yoga studios. Explain the decisions in plain words.

> Look at my database plan and tell me what will hurt later.

## What you get

A few sentences to agree or disagree with, such as "If a customer deletes the account, the invoices stay without the name". Then the tables, and tests with awkward cases to show that the database refuses wrong data.

A database that is already in use is not changed by this skill. That is a separate step with its own care.

## Check it yourself

You know your business best. Try to break the plan with real stories:

- The same customer pays twice by mistake.
- You raise a price. What does last month's invoice show?
- Two people want the last place in the same second.
- Somebody asks you to delete everything about them. What must you keep for the tax office?

If the answer to one of them is "we will see", ask before you build.
