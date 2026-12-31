# Keep keys and passwords safe

## What it does

Your site uses secret keys for payments, mail, hosting and more. This skill makes your AI agent store them properly, and leads you through the right steps when one got out.

## When to use it

- A key was put on GitHub, into a chat, a screenshot or the page.
- You got a warning mail about an exposed secret.
- You set up a new project and ask where the keys belong.

## How to ask

> My .env file was public for an hour. Tell me what to do, step by step, most dangerous first.

> Check that no secret of my project reaches the browser.

## What you get

After a leak: a short list in the right order. Replace the key at the provider, check that the old one is dead, see if somebody used it, close the hole. Your agent works with the names of keys and never needs to see the value.

## Check it yourself

1. Do not paste a key into the chat, also not "just to test it".
2. In the provider's dashboard look at the list of keys. The old one must be gone or marked as revoked.
3. In the same place look at the usage of the last days and for keys or users you do not know.
4. Open your site, choose "View page source" and search for the first letters of your key's name. Nothing should turn up.

Deleting the file is not enough. Whoever copied the key still has it until you replace it.
