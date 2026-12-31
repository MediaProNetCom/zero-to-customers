# Check a live website

## What it does

Opens your site like a visitor and a search engine would, and tests about 25 things: leaked keys, https, private files, search engine basics, share pictures, broken links, first speed numbers and email records.

## When to use it

- Before a launch, and after every big change.
- You are not found in search.
- Your mails land in spam.

## How to ask

> Check https://my-site.example and fix the worst problem first.

## What you get

A list sorted by what hurts most, each with the place, the fix and the skill that does it. Then the same check again, to show it worked.

## Check it yourself

No AI and no account needed, only Node 18 or newer:

```
node skills/site-check/scripts/check.mjs https://my-site.example
```

It reads your site and public DNS records. Nothing is sent to us or anybody else. Use it only on sites you own or were asked to check.
