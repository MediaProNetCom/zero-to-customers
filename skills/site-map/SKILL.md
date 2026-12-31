---
name: site-map
description: "Use when planning the pages of a website or app: 'which pages do I need', sitemap, menu or navigation, URL structure, pages per city, language or filter, public user pages, or when a redesign or relaunch changes addresses and needs redirects. Also when visitors cannot find things or pages have no links to them."
---

# Site map

A page earns its place by answering **one question that no other page answers**, for somebody who really arrives there. Names of pages are cheap to change. **Addresses are not**: others link to them, so decide those as if for ten years.

## Steps

1. **List arrivals, not pages.** Who comes, from where (search, ad, mail, a friend's link, a QR code), with which question? Most do not start on the home page.
2. **Give each question one page.** Two questions that the same person asks in the same minute share a page. If you cannot write three facts that stand only there, it is a section and not a page.
3. **Fill the table** (Output). The column *next action* has exactly one entry. "Linked from" may not be empty.
4. **Add the pages nobody plans** (list below).
5. **Fix the address rules** once, for all.
6. **Draw the line** between public, private and not-for-search.
7. For an existing site: **make the move list** before anything is built.
8. Walk two arrivals through the table, click by click, to the action. A dead end is a missing link, seldom a missing page.

Small is right. A cafe needs one to four pages. A new product: home, price, one or two pages about uses, about or contact, legal. Pages without content yet are not "coming soon", they are left out.

## Pages nobody plans

- 404, which offers the way on, and really answers with status 404
- After an action: thanks, payment failed, mail confirmed, link expired, already used
- Unsubscribe and change of email, which must work without a login
- Privacy, terms, company details, returns: see `skill:privacy-and-legal`
- What is gone: a sold-out or ended item. If it comes back, keep the page and say when. If it has a real successor, redirect there. Otherwise 404 or 410
- Empty states: a category without items, a search without a hit
- Login, forgot password, and where one lands *after* login if the link pointed deeper

## Address rules

- Lowercase, hyphens, readable, in the visitor's language. No file endings that show the technology.
- **Leave out whatever changes:** year, price, position, status, and also the category if an item can move or have two. `/products/red-mug` survives a new menu, `/kitchen/cups/red-mug` does not. The menu and the address need not match.
- If names can change, keep a fixed id in it (`/jobs/481-gardener`), look up by the id and redirect to the current name.
- One form only: with or without `www`, with or without the end slash. The others redirect in **one** step.
- **User pages at the top level** (`/anna`) fight with your own routes for ever. Prefer `/u/anna` or `/@anna`. If it must be the top level: a list of reserved words (every current route plus `admin, api, login, help, about, pricing, support` and files such as `robots.txt`), checked at signup *and* at renaming. A freed name must not go to the next person at once, since old links would point to a stranger.
- **Languages:** each has its own address (`/de/...`), linked to each other, with a visible switch. No automatic redirect by IP or browser language: [Google advises against it](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites). Plan it now even with one language, or accept in writing that the first one stays without a prefix.

## Many similar pages

Pages per town, per use, per rival, per filter: make one only if it would be useful **without a search engine**. Test: hide the town name. Can one still tell the pages apart, by real jobs, prices, people, photos or data? If not, one good page lists all towns. Google names pages made only to rank for similar searches [doorway abuse, and masses of pages without value scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies). Start with the five best and see whether they bring anybody.

**Filters** multiply without end: 5 filters with 6 values, each optional, are 7^5 = 16,807 addresses before sorting. Choose the few combinations people search for and make those real pages with own text. The rest stays usable but out of the crawl: see [Google on filters](https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation).

## Not for search

| Case | Do | Mistake |
|---|---|---|
| Private data | Login and a check of rights | "Nobody knows the link" |
| Test site | Password in front | Only robots.txt, or a `noindex` that goes live with the launch |
| Thanks, cart, inner search | `noindex` | Blocking it in robots.txt too: then the crawler [cannot see the noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| Endless filters | Block crawling | Relying on canonical tags alone |

`robots.txt` is a public file. Never list a secret path there.

## Menu

Words the visitor uses, not your departments: "Prices" and not "Solutions". The menu holds what people choose *between*. Everything else goes into the footer or into the page where it is needed. The one main action stands apart from the menu. An app menu after login is a different menu, sorted by how often a task is done.

## Moving addresses

First ask whether they must change at all. "Nicer" does not pay for the risk. If yes:

1. **Collect old addresses from several sources**: the current sitemap, a crawl, Search Console, analytics, server logs, links from others, addresses in sent mails and printed codes. The crawl alone misses exactly those old pages that others link to.
2. **Map one to one** to the page with the same purpose. Not everything to the home page: Google may treat that [as a soft 404](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes). No match: let it be 404 or 410.
3. Permanent redirects (301 or 308), one hop, query strings kept where campaigns use them. Keep them as long as possible, at least a year (same page).
4. Change the own links, sitemap, canonical and language links to the new addresses.
5. **Test the whole list by program** before launch and on the live site after: old address, status, target, target answers 200. A sample misses the odd ones.

(Google pages checked 2026-12-31.)

## Output

```
| Address | Who arrives, from where | Their one question | Next action | Linked from | Search yes/no | Content ready? |
```

Then: address rules in five lines, menu and footer, the move list if there is one, and **left out**, with the reason. Mark which pages launch first. The content for each comes from `skill:content-plan` and `skill:landing-page`, and what the database must hold from `skill:data-model`.

## Done when

- [ ] Every page has its own question, one next action and at least one link to it
- [ ] Addresses hold nothing that will change
- [ ] Error, expired, thanks and legal pages are in the table
- [ ] No group of pages differs only by a swapped word
- [ ] Private pages are protected by rights, not by hiding
- [ ] On a move: every known old address was requested and ends at the right page in one step
