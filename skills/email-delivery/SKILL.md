---
name: email-delivery
description: "Use when emails land in spam or junk, bounce, arrive late or never, when a mailbox provider such as Gmail, Yahoo or Outlook rejects them, or for SPF, DKIM, DMARC, sender reputation, blocklists, spam complaints, warming up a domain, newsletters and unsubscribe rules. For writing the code that sends, use email-sending."
---

# Email delivery

"In spam" has several causes with opposite cures. Read one real message and find out who refused it and why, before changing anything. Rewriting the text comes last: agents and people like to start there, and it is seldom the reason.

## Steps

1. **Find where it stops.**

   | What you see | Where to look |
   |---|---|
   | The app has no record of sending | The code: `skill:email-sending` |
   | Provider log says suppressed | An old bounce or complaint put the address on the stop list. Find out why before removing it |
   | Bounced | Read the full answer of the receiving server. It usually names the rule |
   | Delivered, nobody finds it | "Delivered" means accepted. It may be in spam: go to step 2 |
   | Deferred, code 4xx | Slow down. Repeating faster makes it worse |

2. **Get the headers of a message that really landed in spam** ("show original" in the mailbox). A test tool's score is no replacement. Read `Authentication-Results`.
3. **Check alignment, not only "pass"** (below).
4. **Compare before you name a cause.** Send the failing message and a plain two-line control, by the same route, to the same mailbox, within minutes. Then the same to a second mailbox provider.

   | Result | Points at |
   |---|---|
   | Both in spam, everywhere | Authentication or the domain's reputation |
   | Both in spam at one provider only | Reputation there. Look in its own sender tools |
   | Only the full message in spam | Its links, a tracking or shortened domain, attachment, then wording |
   | Both arrive | Volume, recipients or timing of the real sending |

   Use a mailbox that never opened your mail. Your own has learned to trust you.
5. **Fix one thing, send again, compare.** Reputation takes days to weeks to follow. Do not promise a date.

## Pass is not enough

SPF and DKIM can pass for the **sending company's** domain while your From address says `example.com`. DMARC asks if one of them passes **for your domain**:

- `dkim=pass header.d=mailer.example.net` with From `@example.com`: not aligned. Switch on your own domain in the sending service.
- `dkim=pass header.d=example.com`: aligned. This also survives forwarding, SPF does not. So get DKIM right first.

Traps in the records:

- Two SPF records are an error, and so are more than 10 DNS lookups inside one ([RFC 7208](https://datatracker.ietf.org/doc/html/rfc7208), checked 2026-12-31). Every `include` counts, with the ones inside it. Remove services you no longer use.
- The From domain must be able to receive mail. Someone will answer.
- A domain that never sends still needs protection: SPF `v=spf1 -all` and DMARC `p=reject`.

## Tighten DMARC in steps

`p=reject` on day one blocks the mail of every service you forgot: invoices, the help desk, the form on the website.

1. `v=DMARC1; p=none; rua=mailto:dmarc@example.com`, and collect reports for at least one full billing month, so that monthly senders show up.
2. For each source in the reports: ours (align it) or not ours. A report tool makes this readable.
3. When all known sources are aligned: `p=quarantine`, wait again, then `p=reject`.

Each step changes live mail, so ask first.

## What the large providers demand

Checked 2026-12-31. Read the page again before relying on a number.

| Provider | From about 5,000 a day | Official page |
|---|---|---|
| Gmail (personal accounts) | SPF, DKIM, aligned DMARC, one-click unsubscribe for marketing. Spam rate below 0.1 %, never 0.3 % | [guidelines](https://support.google.com/a/answer/81126), [FAQ](https://support.google.com/a/answer/14229414) |
| Yahoo (does not name a number) | SPF, DKIM, aligned DMARC, unsubscribe honoured within 2 days, spam rate below 0.3 % | [best practices](https://senders.yahooinc.com/best-practices/) |
| Outlook.com, Hotmail, Live | SPF, DKIM and DMARC must pass, otherwise error 5.7.515 | [support page](https://support.microsoft.com/en-US/Outlook/fix-ndr-error-550-5-7-515-in-outlook-com) |

Small senders need SPF or DKIM at Gmail and Yahoo in any case. Set up all three: it costs nothing. Reaching Gmail's limit once makes you a "bulk sender" for good, says its FAQ.

**Turn the percentage into people.** 0.3 % is 3 complaints in 1,000 delivered mails. With 200 mails, one angry person is 0.5 %. At small numbers look at each complaint, not at the rate. Your sending service may not see complaints at Gmail at all, so a zero there proves nothing: set up Gmail's Postmaster Tools.

## Unsubscribe that works

- Headers `List-Unsubscribe` with an https address and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`, both covered by the DKIM signature.
- The mailbox sends a **POST** without cookies and does not follow redirects ([RFC 8058](https://datatracker.ietf.org/doc/html/rfc8058), checked 2026-12-31). A login page or an "are you sure" page breaks it.
- A **GET** must not unsubscribe anybody. Security scanners open links in mails. Show a button there.
- Test it: `curl -X POST -d 'List-Unsubscribe=One-Click' '<address from the header>'`, then see if a further newsletter to that person is stopped.

## Protect the mail that matters

- **Separate streams.** Password resets and receipts from one subdomain, newsletters from another (`mail.example.com`, `news.example.com`). A bad newsletter must not block the password mail. A new subdomain is no escape from a bad reputation, though.
- **Stop lists are shared.** A hard bounce, complaint or unsubscribe must hold in every tool, also after a new import. An unsubscribe from news does not stop receipts.
- **Growing volume:** begin with people who clicked, bought or signed in lately. Raise the volume step by step, only while bounces and complaints stay low. Agree on the stop limit before the start: complaints reach 0.1 %, or an unusual rise in bounces or 4xx answers.
- **Old or bought lists:** do not send. They contain dead addresses and traps, and in many places the law asks for consent (`skill:privacy-and-legal`). For an old list of real customers, begin with those active in recent months and drop the rest.
- **Forms:** a bot can enter strangers' addresses, and you send them mail they never wanted. See `skill:spam-and-abuse`.

## Do not trust these numbers

- **Opens:** mailboxes and privacy functions load pictures on their own or block them. Judge by clicks, replies and purchases.
- **Clicks within seconds of delivery**, on every link: a scanner, not a person.
- **"99 % delivered":** accepted, spam folder included.

## Stop and say so

- No headers and no bounce text: say "cause unknown" and ask for one of them.
- On a blocklist: find and end the reason first, then ask for removal. Being on a small list often has no effect. See if a bounce names it.
- Shared sending address with bad neighbours: only the service can fix that. Write to it with the bounce text.

## Done when

- [ ] The cause was shown by a header, a bounce text or the comparison, not assumed
- [ ] A message to a fresh mailbox shows DMARC pass, with your own domain in DKIM
- [ ] The same test that failed was repeated and its result is in the report, per provider
- [ ] Unsubscribe was tested with a POST
- [ ] The report says what still needs time, and which number to look at and when
