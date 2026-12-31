---
name: admin-area
description: "Use when the owner or the support team needs a back office: 'build an admin panel', 'I need to see my orders and users', 'refund button', 'edit a user', 'log in as a customer', bulk actions, exports, roles for staff, or when somebody changes customer data directly in the database."
---

# Admin area

The admin area has the most power and usually gets the least care. Build it from the questions the owner asks every day, not from the tables in the database, and treat every button as if a tired person will press it on the wrong row.

## Steps

1. **Collect the real tasks.** What did you look up or change by hand in the last two weeks? What do customers write about? Five tasks are enough for a first version. Typical: find a customer by email and see everything about them, see why a payment failed, refund, block, correct a text.
2. **Decide what not to build.** The payment provider, the mail service and the statistics tool have their own screens. Link to the exact record there. A ready-made admin tool is fine for simple editing if it sits behind your own login and rights. Build your own for actions with rules.
3. **Lock the door first** (below), before the first screen has data.
4. **Reading before writing:** search and one page per customer with everything in time order. This alone saves the most support time.
5. **Then the actions**, one by one, each with the rules below.
6. **Test with a normal account and without login** against every admin address, including the ones that only save.

## The door

- **Every admin route and every saving action checks the right itself, on the server.** Hidden links protect nothing, and neither does one check in the page layout: in many frameworks the saving functions can be called without ever loading the page. Best: one wrapper that all admin actions must pass, and a test that lists all admin routes and calls each without a login.
- **The first admin** is made by a command on the server or a value set by hand in the database. Never "the first person who signs up", never a default password, never a list of emails without checking that the email was confirmed.
- **Second factor** for every admin account. Ask for the password or factor again before refunds, exports and changes of rights.
- **Taking a right away works at once,** also for sessions that are already open. Read the role from the database, not only from a token that lives for days.
- Two roles are enough at first: "support" sees and helps, "owner" does money, exports and rights. More on roles: `skill:access-rights`.
- Keep it out of search engines, but do not call a secret address protection.

## Rules for an action

| Action | Needed |
|---|---|
| Change of customer data | Old and new value in the record, in the same transaction as the change |
| Refund, credit | Through the payment provider, with a key that stops a double click from paying twice. Your own record follows the provider's answer |
| Delete | First off and invisible, removed for good after a set time. Show what hangs on it: orders, files, a running subscription that would go on charging |
| Block a user | Ends open sessions and says what happens to a running payment |
| Something for many rows | See below |
| Send a message to customers | Test to yourself, the number of people, and a stop button |

**Many rows at once:**

1. Show the number and the first rows.
2. Keep the list of ids that was shown, and act on exactly that. If you run the filter again at the click, new rows slip in.
3. Look for the exceptions: people who paid, who signed up minutes ago, staff accounts.
4. For large numbers or deletion, let the person type the number.
5. Work in portions that can be stopped and continued. Report done, skipped and failed.

**The record (audit log):** who, when, what, on which customer, old and new value, reason in words, and "on behalf of" if it applies. The admin area can add to it and never change it. Do not write passwords, tokens or full card data into it. Without it, "who changed this price?" has no answer, and a stolen account leaves no trace.

## Looking through a customer's eyes

Staff never ask for a password. Build "view as": read-only, started with a reason, ends by itself after a short time, with a bar across the page that cannot be overlooked. Payments, password, email and deletion stay blocked. The record names the staff member, not the customer. Mention it in the privacy text (`skill:privacy-and-legal`).

## Traps that come from outside

- **Names and messages of customers are strangers' input.** An address field with a script in it runs in the browser of the most powerful user. Never print it as raw HTML, also not in a "preview" of an email.
- **Exports:** a cell that begins with `=`, `+`, `-` or `@` can run as a formula when opened in a spreadsheet. [OWASP lists the characters and the counter-measures](https://community.owasp.org/attacks/CSV_Injection) (checked 2026-12-31), and that no single one fits every program. An export is also a copy of your customers on somebody's laptop: only the needed columns, only for the owner role, recorded.
- **Links in the admin area to customer websites** open with `rel="noreferrer"`, so the address with an id does not travel along.

## Make it quick to use

- One search field that takes an email, a name, an order number or an id, also with spaces around it from copying.
- Dense tables, small fields for small values, filters in one line and in the address, so that a view can be sent to a colleague. Page by page on the server from the start.
- Time with its zone. "Today" means the owner's day.
- A state in words with its reason ("refused by the bank, second try on 3 May"), not `status: 4`.
- The live system and the test copy must look different at first sight, for example by a coloured bar. Mixing them up is how test actions hit real customers.
- Owners often do this on a phone. Check at least the search and the two most common actions there (`skill:phone-first`).

## Done when

- [ ] The five real tasks can be done without the database
- [ ] Every admin route and action was called without login and as a normal user, and refused
- [ ] Each change writes a record with old value, new value and person, and you saw one
- [ ] Actions on many rows show the exact list first. A double click does it once
- [ ] Nothing was run on real customer data without a yes
