# Tests that catch real faults

## What it does

Adds a small number of automatic checks for the things that would really hurt: wrong prices, customers who see each other's data, a broken order path. Each check is proven by breaking the code once on purpose.

## When to use it

- You are afraid to change something because it may break.
- The same fault came back.
- Before you go live, or before a big change.
- A test fails "sometimes".

## How to ask

> We have no tests. Protect what would cost us the most money first. You have one day.

> This bug came back twice. Repair it so that it cannot come back unnoticed.

## What you get

A few tests with a reason for each, one command to run them, and a list of what is still not tested.

## Check it yourself

- Ask: "Show me this test failing." If nobody can, the test proves nothing.
- Ask: "Was a test changed or switched off to make it green?" The answer should be in the report.
- Go once through your own order with the test card of your payment provider.
