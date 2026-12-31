# Launch your product and get listed

## What it does

Finds launch sites and directories that fit your product, checks that their submit pages still work, writes a text for each, and keeps track of what went live.

## When to use it

- Your product is online and somebody can use it and pay for it.
- You want your first visitors, or honest links from places that fit.
- You submitted somewhere and want to know what became of it.

## How to ask

> My booking tool for dog groomers is live at https://my-site.example. Find 15 places to launch it and prepare the texts.

> Check which of my submissions are live.

## What you get

A short list with the reason for each place, today's conditions, ready texts in different lengths, and a table that shows what was sent and what is live. You press "send" yourself.

## Check it yourself

See the list without any AI:

```
node skills/launch-sites/scripts/pick.mjs --kind launch --no-badge --limit 10 --verify
```

The list holds places that accepted at least one submission of ours. A few of them are our own sites, and those are marked.
