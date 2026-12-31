# Change a live database safely

## What it does

Your database holds everything your customers gave you. This skill makes your AI agent change it without freezing the site, losing data or breaking the version that is still running.

## When to use it

- You need a new field, a new table or a faster search.
- Existing data must be corrected or filled in.
- A deploy froze the site, or a migration stopped halfway.

## How to ask

> Add a "company" field to customers. The site is live.

> The last migration hung and the site was down. Find out why and make sure it does not happen again.

## What you get

For small tables a simple change. For large or busy ones, a plan in steps: what is changed, how long it blocks, what the way back is, and what waits for a later release. Your agent asks you before it runs anything on the live database.

## Check it yourself

Ask your agent these four questions before you say yes:

1. How many rows does this table have on the live site?
2. On what copy did you try it, and how long did it take?
3. Does the version that is online now still work after the change?
4. When did we last restore a backup?

"I assume" is not an answer to any of them.
