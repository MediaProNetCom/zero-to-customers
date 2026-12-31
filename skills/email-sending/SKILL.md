---
name: email-sending
description: "Use when code sends email: confirmations, password resets, receipts, reminders, invitations, contact forms, newsletters, or when mails are lost, sent twice, sent to the wrong person, arrive hours late, say 'Hi null', or a test sent mail to real customers."
---

# Email sending

A mail cannot be taken back and a lost one makes no noise. So the code has to know, for every mail, that it should exist, whether it was sent and what became of it. Whether it lands in the inbox is `skill:email-delivery`.

## Steps

1. **List every mail the app sends**: what starts it, to whom, what the reader loses if it never comes, after how long it is useless. This list is the base for all choices below.
2. **Find how it is sent now.** A call to the mail provider inside a page request, before the database commit, or in a loop over users is the usual fault.
3. **Build the outbox** (next part), or use the job queue that the project already has. Do not add a new queue service for a few hundred mails a day: a table and a worker each minute do it.
4. **Handle answers and bounces**, then the traps.
5. **Send to yourself first.** Ask before any mail goes to real people, with the count, the text and one filled example.

## The outbox

Write the mail as a row **in the same transaction** as the thing it reports:

```
outbox: id, kind, user_id, to_address, data, unique_key, status, tries, next_try_at, useless_after, provider_id
unique_key examples:  receipt:order-812    reset:token-id    news-2027-01:user-44
status: pending, sending, sent, unknown, failed, dropped
```

- The order is saved, so the mail is saved. The order is rolled back, so no mail goes out about an order that does not exist.
- `unique_key` has a unique index. The second click, the repeated webhook and the restarted script cannot make a second mail.
- The worker claims rows (`FOR UPDATE SKIP LOCKED` or the like), so that two workers do not take the same one. A row left on `sending` by a crash becomes `unknown`, not `pending`.

## What the provider's answer means

| Answer | Meaning | Do |
|---|---|---|
| Accepted | They have it. **Not** "delivered" | `sent`, keep their id |
| Timeout, connection lost | Nobody knows | `unknown`. Try again with the **same** idempotency key if the provider has one. If not: repeat what people wait for (reset, receipt), do not repeat news |
| 429, HTTP 5xx | Later | Wait longer each time: 1, 5, 30 minutes, 2 hours |
| HTTP 4xx | Your fault or a blocked address | Do not repeat. Alarm if many |
| SMTP 4xx | **Temporary**, the opposite of HTTP | Repeat |
| SMTP 5xx | Final | Do not repeat, mark the address |

A login code that arrives after two hours confuses people. Look at `useless_after` before each try: a few minutes for codes, an hour for reset links, a day or more for receipts. Drop it and count the drop.

**Bounces and complaints** come later, through the provider's webhook. A hard bounce or a spam complaint puts the address on a stop list, which the worker reads before every send. Show the person in the app that their address does not work, they cannot learn it by mail.

## Two kinds, kept apart

| | Mails about something the person did | News and offers |
|---|---|---|
| Examples | Receipt, reset, security notice | Newsletter, "we miss you", new feature |
| After unsubscribe | Still sent | Never sent |
| Unsubscribe link | No | Yes, one click, without login |
| Sender | `mail.example.com` | Another subdomain, so that complaints do not hurt the receipts |

An offer inside a receipt can turn it into advertising in the eyes of the law. The US rule and its deadlines: [FTC guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) (checked 2026-12-31). Many other countries ask for consent before the first offer: `skill:privacy-and-legal`.

## Sending to many

1. Make one outbox row per person first, then send. A crash at number 3,000 goes on at 3,001.
2. Check unsubscribe, stop list and the reason for the mail **at the moment of sending**. The list was made an hour ago. Somebody has unsubscribed, the person you remind has paid.
3. Send to 50 people, wait an hour, look at bounces and complaints, then the rest.
4. Have a switch in the settings that stops the worker without a deploy, and a daily limit per kind. A loop with a fault can send more in ten minutes than you did all year.

## Traps

- **Test system, real people.** A copy of the live database plus a working mail key. Outside live the worker sends only to a short list of allowed addresses, in code, and off is the default.
- **Visitor as sender.** Contact form with the visitor's address in `From`: their domain does not allow your server, so it is refused. Use your own `From` and put the visitor in `Reply-To`. Save the message in the database as well.
- **Your form as a spam machine.** "Invite a friend" with a free text sends a stranger's words under your name to anybody. Fixed text, limits per account, and a name with a web address in it is refused.
- **Line breaks in names and subjects** can add headers such as `Bcc`. Refuse them where you build the mail. Escape names in HTML mail as on a page.
- **"Hi null".** The test for each template: render it with every optional field empty. Missing data fails loudly before sending.
- **Links.** Full address from the settings, never from the request (`skill:login-and-accounts`), and never a link to the test system.
- **Logs.** Subject and id, not the body: a reset link in a log is a key to the account.
- **Reminders by local time.** Store the person's time zone, or say in the text which zone is meant. A job that runs at 2:30 can run twice or never when the clocks change.

## After a loss

Fixing the code is half. Find who should have got a mail in that time (orders without a sent receipt), show the count and the oldest date, and ask whether to send late. A late receipt is welcome, a late reset link is not.

## Report

One table: mail, trigger, sent through the outbox yes/no, useless after, doubles prevented by which key, tested how. Then open points and numbers: waiting, unknown, failed, dropped.

## Done when

- [ ] Every mail of the list goes through one place in the code
- [ ] Test: provider switched off, order made, provider on again. Exactly one mail arrives
- [ ] Test: the same event twice at the same time. One mail
- [ ] Outside live no mail can reach a real customer
- [ ] An alarm exists for "oldest waiting mail is older than 15 minutes" (`skill:monitoring`)
- [ ] Unsubscribe works without login and is respected by the next send
