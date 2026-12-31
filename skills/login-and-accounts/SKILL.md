---
name: login-and-accounts
description: "Use when building or fixing sign up, login, logout, password reset, magic links, one-time codes, 'Sign in with Google', two-step login, sessions, email change or account deletion, or when users say 'I cannot log in', 'the reset link does not work', 'I get logged out' or 'I have two accounts'."
---

# Login and accounts

The login form is the easy part. Accounts are stolen through the side doors: reset, account linking, email change and old sessions. Use a maintained library or service for the core and spend your care on those doors.

## Steps

1. **Look at what exists.** Find the login library, the user table, the session store and every route that creates a session. An app with two ways to create a session has two sets of faults.
2. **Choose the method** with the table. If the stack already has a maintained login library, use it. Writing your own password code needs a reason that you can say aloud.
3. **Build the side doors in the same task**, not "later": reset, email change, logout everywhere, account deletion. A login without reset is not finished, because the first customer who forgets writes to support.
4. **Walk through the traps below** and fix what applies.
5. **Test the attacks**, not only the happy path: see "Prove it".

## Which method

| Situation | Choose | Reason |
|---|---|---|
| Customers log in a few times a year | Link or code by email | They would use the reset every time anyway |
| Customers log in daily | Password or passkey, plus one big provider | Waiting for a mail every day drives people away |
| Business customers | Leave room for single sign-on: a user can have several login methods | It is asked for in the first big deal |
| Admins and staff | Any of these, plus a second factor that is not email | One staff account opens everybody's data |

Whatever you choose, keep `users` and `login_methods` as two tables. One user, many methods. Provider columns on the user table make the second provider painful.

## Traps

**The waiting attacker.** Somebody signs up with your customer's email and a password, and never confirms. Months later the customer clicks "Sign in with Google", the app sees the same email and joins the accounts. The attacker's password still works. Rule: join automatically only if the provider says the email is verified **and** the existing account confirmed the same email. If the existing one never confirmed, remove its password, its sessions and its API keys before joining.

**Email as the key.** People change addresses, and companies give old addresses to new staff. Store issuer plus the provider's user id (`sub`). Google says so for its own login: [OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect) (checked 2026-12-31).

**Links that are used before the click.** Mail scanners at companies open every link. If GET uses the token, the person sees "already used". GET shows a page with a button, POST uses the token.

**Reset links built from the request.** If the address in the mail comes from the `Host` header, an attacker asks for a reset with a forged host and the victim's token goes to the attacker's site. Build links from a configured site address.

**Reset that leaves the thief inside.** After a password reset or change, end all other sessions. After a reset, a second factor stays on: reset must not be the way around it.

**Codes that can be guessed.** Six digits are a million options. Allow about 5 tries, and count them on the **account**, not on the code. If a new code resets the counter, there is no limit.

**A lock as a weapon.** A permanent lock after 5 wrong tries lets anybody lock out any customer. Slow down per account and per network address, with a growing wait, and let reset still work.

**Email change without a word.** Ask for the password or a fresh login, confirm the new address before it counts, and tell the **old** address with a way to object. A stolen session plus a silent email change is a lost account.

**`?next=` that leaves the site.** A check for "starts with /" lets `//evil.example` and `/\evil.example` pass. Parse it against your own origin and compare the origin.

**Tokens that cannot be taken back.** A self-contained token (JWT) stays valid until it runs out, also after logout, a ban or a role change. For a website use a random session id in a cookie (`HttpOnly`, `Secure`, `SameSite=Lax`) with the session stored on the server. If tokens are needed, let them live minutes and check bans on refresh. Never keep them in `localStorage`, where one injected script reads them.

**Two accounts for one person.** `Ana@example.com` and `ana@example.com`. Trim and lowercase for the comparison and put a **unique index** on it: a check in code loses when two requests arrive together. Do not remove dots or `+tags`, for many providers these are different people.

**Telling who is a customer.** Login and reset answer the same for known and unknown addresses, and take the same time: hash a dummy password when the user does not exist, and send the mail after the answer. On sign up the clean way is "check your mail" for both, where a known address gets "you already have an account".

## Passwords, if you keep them

- Length instead of rules: at least 15 characters when the password is the only factor, at least 8 with a second one, allow 64 or more, allow paste, no forced capitals or digits, no change every 90 days, refuse known leaked ones. Source: [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-31). A shop may choose less than 15. Then it is a decision, written down, and leaked passwords are still refused.
- Hash with Argon2id. Current settings: [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) (checked 2026-12-31). An existing bcrypt is fine to keep, but it takes only the first 72 **bytes**: refuse longer ones, or two different long passwords may both open the account.
- Changing the hash: rehash at the next successful login. Do not force everybody to reset.

## Deleting an account

Decide before writing the button: what happens to a running subscription (cancel it at the payment provider first, or the person pays for nothing), to content shared with others, and to invoices that must be kept. See `skill:privacy-and-legal`.

## Prove it

Run these as automated tests where possible:

1. Sign up with a victim's email, do not confirm, then enter with the provider login: the first password must fail.
2. Log in on two browsers, reset the password in one: the other is out at its next request.
3. Open the reset link twice with GET, then use it: works. Use it again: refused.
4. Ask for ten codes with four wrong tries each: blocked long before the end.
5. Copy the session cookie, log out, send a request with the copy: refused.

## Stop and ask

- Before you end all sessions or force resets on a live system: every customer notices.
- Before you move to another login provider: ask if the old one exports password hashes. If not, every customer needs a reset, and that needs a plan.
- Regulated services (health, money, children) have their own identity rules. Say that this skill does not cover them.

## Report

One table: flow (sign up, login, reset, email change, logout, delete), how it behaves now, how it was tested. Below it, what is open.

## Done when

- [ ] The five tests above ran, with their results
- [ ] Reset, email change and "log out everywhere" exist and work on a phone
- [ ] A unique index on the normalised email exists in the database itself
- [ ] Staff accounts have a second factor
- [ ] What a user may see after login was checked with `skill:access-rights`
