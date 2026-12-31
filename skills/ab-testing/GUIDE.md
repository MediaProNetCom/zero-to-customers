# Compare two versions honestly

## What it does

Helps you find out which of two versions works better, and tells you before you start if you have enough visitors to ever know. Often the honest answer is "not enough", and then you get a better way.

## When to use it

- You want to try a new headline, page, email or signup.
- A test is running and one version seems to win.
- Somebody says "the new one is 80 % better" after a few days.

## How to ask

> 1,500 people a week see my signup page and 3 % sign up. Can I test a new headline?

> Old version: 5300 people, 159 orders. New version: 5310 people, 214 orders. Which one is better?

## What you get

Before: the number of visitors you need, the weeks it takes, and a yes or no. After: a clear result with its range of doubt, and one decision.

Two things surprise most people. Small gains need tens of thousands of visitors. And if you stop as soon as one version looks good, you will often pick a "winner" that is not better at all.

## Check it yourself

No AI needed, only Node 18 or newer. It works offline:

```
node skills/ab-testing/scripts/ab.mjs plan --base 3 --to 4 --weekly 1500
node skills/ab-testing/scripts/ab.mjs read --a 5300,159 --b 5310,214
```

The first line asks: from 3 % to 4 %, with 1,500 visitors a week, how long? The second reads a finished test.
