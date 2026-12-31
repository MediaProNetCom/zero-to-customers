---
name: privacy-and-legal
description: "Use when a site needs a privacy policy, terms, imprint, cookie banner, consent, refund or withdrawal page, when asking about GDPR, CCPA, children, newsletters or selling to consumers, when a person wants their data or its deletion, or after customer data was exposed."
---

# Privacy and legal

**This is not legal advice, and you are not a lawyer. Tell the user so once, clearly, at the start.** What you can do well: find out what the site really does with data, make the site behave as its texts say, prepare drafts with marked gaps, and say when a lawyer is needed.

The usual fault is a fine text about a site that does something else. A wrong statement in a policy is worse than a missing one. So: facts first, then behaviour, then text.

## Steps

1. **Three questions**, if not known: Where is the company, and what is its legal form? In which countries are the customers? Consumers, businesses or children? The law follows the customers too, not only the company.
2. **Make the data list from the code**, not from a template:

   | Data | Where it comes from | Why | Who gets it (service, country) | Kept until |
   |---|---|---|---|---|

   Look at: forms, database columns, log files, analytics, error reports, mail, payment, chat, maps, fonts and videos from other sites, AI services, backups. Open the site in a fresh browser and write down **each foreign address** that is called. This finds what nobody remembers.
3. **Mark what is wrong with the behaviour** and fix that first: loaded before consent, kept for ever, more collected than used, a service without a contract. Deleting a field is often the best repair.
4. **Read the current rules** on the official pages below for the countries that matter. Laws change: write the date.
5. **Draft the texts** from the list. Each sentence must have a line in the list behind it.
6. **Give the open questions** to the user, and those for a lawyer apart from them. Publishing is the user's decision.

## Rules to read, with what is often missed

Checked 2026-12-31. The two EU law texts (Directive, Regulation) were read through a copy and a summary, not on the linked page: open them yourself. Read all of them again, do not quote from here.

| Topic | What agents get wrong | Page |
|---|---|---|
| Data breach (EU) | The authority has to hear within **72 hours** after you become aware, weekends count, unless a risk to people is unlikely. Incomplete is allowed, late needs reasons. People themselves are told when the risk is high. There were plans in the EU to change this rule: check which one is in force | [EDPB guide](https://www.edpb.europa.eu/sme-data-protection-guide/data-breaches_en) |
| Requests by people (EU) | Answer within **one month**, also when the answer is no. Ask for more proof of identity only with a real doubt, not a passport by default | [EDPB guide](https://www.edpb.europa.eu/sme-data-protection-guide/respect-individuals-rights_en) |
| Cookies and tracking (EU) | Nothing that needs consent loads before the yes. Boxes ticked in advance do not count. Most authorities want "no" to be there wherever "yes" is. Local storage and pixels count like cookies | [EDPB cookie banner report](https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf) |
| Selling to consumers online (EU) | Order button that says that it costs money, price and duration right beside it, 14 days to withdraw, and the special consent for digital goods that start at once | [Your Europe](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/ecommerce-distance-selling/index_en.htm) |
| Withdrawal button (EU) | From **19 June 2026** online contracts with a right to withdraw need a clearly named function for it on the site, with a second step to confirm and a receipt. Each country has its own law for it | [Directive 2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng) |
| Link to the EU platform for online disputes | Old templates still have it. The platform was closed on 20 July 2025. Remove the link | [Regulation 2024/3228](https://eur-lex.europa.eu/eli/reg/2024/3228/oj/eng) |
| Marketing mail (US) | Business recipients count too. Postal address in each mail, and a working way out | [FTC](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) |
| Children (US) | Under 13: consent of a parent before collecting. A box "I am 13" does not help when the site is made for children | [FTC](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) |
| California | Applies only above certain sizes. Read who is covered before you add a "Do not sell" link or say that it is not needed | [Attorney General](https://oag.ca.gov/privacy/ccpa) (not opened for this skill, read it) |

For a country not listed: find the page of its data protection authority and of its consumer office. If you cannot find an official page, say so instead of filling the gap from memory.

## Behaviour before text

- **Consent is not the answer to everything.** Sending the ordered goods needs no consent. Asking anyway means that people may say no and you must stop. Consent is for things people do not need from you: advertising, most tracking, news.
- **The best cookie banner is none.** If the site uses only what it needs to work, it needs no banner in most places. Propose this before building one. Whether a measuring tool "without cookies" is free of consent depends on the country and the tool. The maker's advertising is no proof.
- **Test the banner:** fresh browser, touch nothing, list the calls. Then "no", list again. Both lists hold only what is needed. Then "yes", then change to "no" later.
- **Hashed is not anonymous.** A hashed email still points to one person.
- **Deletion must work** before the policy promises it: database, files, mail tool, analytics, support tool, error reports. Invoices usually have to stay for years: keep them, remove the rest. Backups: say how long they live, and delete again after a restore.
- **Each service that gets customer data** needs a data contract, mostly a page in its settings to accept. List who has none.
- **Training and AI services:** say plainly if customer texts go to one. Check in its terms whether it may learn from them.

## Texts

- Write for the reader: short, what, why, who, how long, how to say no.
- Unknown is written as `[MISSING: registered address]`. Never invent a company number, an address, a data officer or a court.
- Forbidden without proof: "we never share your data", "bank level security", "fully compliant", "certified", and seals of any kind.
- Do not copy the terms of another company. They fit its business, and the text belongs to it.
- Say the same everywhere: the policy, the banner, the sign up form and the app store entry.
- Date and version at the top. Keep old versions, and store which version a customer accepted.

## A person writes "delete my data"

1. Note the date. The clock runs also when they wrote to the wrong address.
2. Check that it is them with what you have, such as a mail from the known address.
3. Show the user the list of what will be deleted and what must stay, with the reason. Ask for a yes, it cannot be undone.
4. Delete in all places, answer the person, note that it was done without keeping what you deleted.

## A lawyer is needed

Say it clearly and do not write around it: health, money, insurance, gambling, alcohol or children · data exposed · a letter from an authority or a lawyer (dates run, do not answer it yourself) · first contracts with large customers · a marketplace where others sell · user content on a large scale · selling to consumers in several countries · investors · anything where the user asks "are we allowed to ...?" and a wrong answer costs real money.

A cheap way: let a lawyer check the finished list and drafts instead of starting from zero.

## Report

> **Not legal advice.** **Fixed on the site:** ... **Drafts ready:** ... with N gaps **You decide:** ... **For a lawyer:** the exact questions **Rules read:** page and date

## Done when

- [ ] The data list was made from the code and from the calls a fresh browser makes
- [ ] The site does what the texts say, tested with "yes" and "no"
- [ ] No invented fact, all gaps are marked
- [ ] Each legal statement has an official page and a date
- [ ] The user knows that this is not legal advice and which questions go to a lawyer
