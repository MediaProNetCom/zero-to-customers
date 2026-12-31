---
name: secrets-safety
description: "Use when a key, password, token or .env file was committed, shown in a page, a log, a screenshot or a chat, when a provider or scanner reports a leaked secret, when setting up environment variables, or when asking 'is it safe to put this key here', 'can I use this key in the browser' or 'how do I rotate keys'."
---

# Secrets safety

A secret that was seen once is no longer a secret. Deleting it from the code changes nothing for the person who copied it. Only the provider can make it worthless.

**For you, the agent:** never print a secret, also not partly, not in a command, a commit, a report or a test. Work with names and places. To see if a value is set, print yes or no and its length. Do not open `.env` files to "have a look", list only the names in them. If the user pastes a secret into the chat, use it for nothing, say that it is now in the chat history and has to be replaced.

## Steps when something leaked

1. **Name it:** which provider, what it can do (read, write, spend, delete), live or test, since when it was visible and to whom. Do not wait for the full picture before step 2.
2. **Replace it at the provider**, in the order of the table. This is the user's click in most cases: give the exact page and wait.
3. **Put the new value** into every place that uses it (host, build system, jobs, a colleague's computer), deploy, test one harmless call.
4. **Make the old one invalid**, and prove it: a call with the old key must fail. A key that was "rotated" but still works is the most common mistake here.
5. **Look for what the finder did.** Usage and cost since the leak, and things that stay after the key is gone: new keys, users, webhooks, mail forwarding rules, servers in unused regions. Something strange: `skill:incident`.
6. **Close the source**, so that the new key does not leak the same way.
7. **Clean the history** only now, if at all.

| What the key can do | Order |
|---|---|
| Move money, open a cloud account, read customer data, publish packages, and the leak was public | Make it invalid **now**, and accept that the site is broken for some minutes. Say this and get a yes |
| Send mail, call a paid service | Create the new one first, deploy, then end the old one, within the hour. Set a cost limit meanwhile |
| Seen only by a few known people | Same order, today |
| Test key without real data | Replace when convenient, still replace |

## Some secrets cannot simply be swapped

| Secret | What happens when you change it | Do |
|---|---|---|
| Key that encrypts stored data | Old data becomes unreadable | Accept two keys: read with both, write with the new one, encrypt old rows again, then remove the old. Whoever has a copy of the data **and** the old key can still read it, so it may be a data breach |
| Key that signs logins or links | Everybody is logged out, open reset links die | Right after a public leak that is what you want. Announce it |
| Webhook secret | Messages fail until both sides agree | Many providers sign with both for a while. Check both, then remove the old |
| Database password | All parts lose the connection | Second user with a new password, move over, delete the first. Also ask why the database can be reached from outside |
| Key inside a phone app | Old app versions stop working | It never was a secret. Move the call to your server |

## Where they leak without a commit

- **Public prefix.** `NEXT_PUBLIC_`, `VITE_`, `PUBLIC_` and the like write the value into the files for the browser at build time: [example](https://nextjs.org/docs/app/guides/environment-variables) (checked 2026-12-31). When a value is "undefined" in the browser, the cure is a call on the server, never the prefix.
- **Objects handed to the browser.** A settings or user object goes from server code to a browser component, and the framework writes all of it into the page. Nothing shows on the screen. Pass single fields from an allowed list.
- **Old copies.** Each deploy keeps its own files and often its own address. After the fix the old bundle still holds the key. That is one more reason for step 4.
- **Build and images.** A secret copied into a container and deleted in a later step is still in the lower layer. Build logs print the environment when a tool fails.
- **Errors and support.** Error reports with request headers, screenshots of settings pages, database dumps on a laptop.
- **`.gitignore` added too late.** It does not stop tracking a file that is already in git. `git rm --cached` does, and the history keeps it.

## Which keys may be public

Some are made for it: publishable payment keys, map keys, the public key of a hosted database. "Public" holds only with the matching limit: the map key tied to your domain with a daily cap, the hosted database with row rules on **every** table (`skill:access-rights`). Check the limit before you say that it is fine.

## Cleaning the history

After the key is worthless it is mostly not needed. It is needed when the file holds personal data, or something that cannot be replaced. Then: all branches and tags, everybody clones again, and forks, old copies and cached views at the code host stay until the host removes them: [removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) (checked 2026-12-31). A forced push changes the work of others: ask first.

## Setting it up well

1. One file `.env.example` with names, a word on each and no values. The app checks at the start that all are set and names the missing one.
2. One key per place and per purpose: live, test, mail, backup. Then a leak has one source and one thing to replace. Give each the smallest rights the provider offers.
3. Test and preview copies never hold live keys.
4. A scanner before each commit and one more in the build. A hook on one computer protects one computer.
5. Write down for each secret: where it is made, where it is used, what breaks when it changes. **Names only.** This list turns a bad night into ten minutes.

## Report

> **Leaked:** kind, provider, where, visible since **New key active:** yes / no **Old key refused:** proof **Strange use found:** yes / no / could not look **Source closed:** how **Open:** ...

## Done when

- [ ] A call with the old key was refused
- [ ] The provider account was checked for use and for things left behind, or the report says that nobody could look
- [ ] The path of the leak is closed and a scanner would catch it next time
- [ ] No value stands in the code, the report or the chat
- [ ] If customer data could be read with it: `skill:privacy-and-legal`, because a clock may be running
