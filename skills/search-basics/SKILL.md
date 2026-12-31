---
name: search-basics
description: "Use when a site is not on Google or Bing, pages are not indexed, traffic from search dropped, or someone asks for SEO, titles and descriptions, a sitemap, robots.txt, canonical tags, structured data or schema, Search Console, or is about to change addresses, move a domain or launch and wants to be found."
---

# Search basics

Work down one chain and stop at the first broken link: **reachable, readable, indexed, relevant, chosen**. Better titles do nothing for a page that is not indexed, and more pages do nothing when nobody searches for the topic. Most wasted search work fixes a later link while an earlier one is broken.

## Steps

### 1. Find the broken link

Use the report in Search Console and Bing Webmaster Tools if the user has them. If not, setting them up is the first task: nothing else shows what the search engine really sees. Ask the user to do the login and the ownership step.

| What you see | Broken link | Go to |
|---|---|---|
| Error, login page, bot check, `noindex`, blocked in robots.txt | Reachable | Step 2 |
| The address works, but the text is missing in the raw HTML | Readable | Step 3 |
| "Crawled, currently not indexed" | Indexed: the engine saw it and did not keep it | Step 4 |
| "Discovered, currently not indexed" | Indexed: known, not fetched yet | Links from strong pages, server speed, patience |
| Indexed, nearly no impressions | Relevant: nobody searches this, or the page does not say it | `skill:content-plan` |
| Impressions, few clicks | Chosen: title and snippet, or a position far down | Step 5 |
| Clicks, no signups | Not a search problem | `skill:landing-page` |

`site:example.com` in the search box is a quick hint, not a proof. URL Inspection is the proof for one address.

### 2. Reachable

Fetch the page, not the source code: a header or a proxy can add what no file shows.

```
curl -sIL https://example.com/page                                   # status, redirects, X-Robots-Tag
curl -sL https://example.com/page | grep -iE 'noindex|canonical'
curl -s https://example.com/robots.txt
```

Traps that hide a whole site:

- **`noindex` or `Disallow: /` from the test version went live.** Check it after every launch, in the live answer.
- **`noindex` together with a robots.txt block.** The crawler may not open the page, so it never sees the `noindex`, and the address can still show up ([Google, block indexing](https://developers.google.com/search/docs/crawling-indexing/block-indexing), checked 2026-12-31). To remove a page: allow crawling, send `noindex`.
- **robots.txt used to hide private pages.** It is a public list of what you want to hide. Private pages need a login (`skill:access-rights`).
- **Every page has the canonical of the home page**, often from a shared layout. The engine is told that only one page exists.
- **"Not found" answers with status 200.** Single-page apps do this. Ask for a made-up address and look at the status.
- Bot protection or a country block stops crawlers while your own browser works. URL Inspection shows it.

### 3. Readable

Look at the raw HTML from `curl`. The main text, the `<title>` and real `<a href>` links must be in it. Google can run JavaScript, later and not always; many other crawlers do not. A page built only in the browser: render it on the server or at build time, public pages first. A menu made of buttons with click handlers has no links to follow.

A `noindex` in the first HTML that a script removes later is still a `noindex`.

### 4. Worth keeping in the index

"Crawled, currently not indexed" is rarely a technical fault. Google says itself that it does not index all pages. Ask of the page: **would anyone miss it if it were gone?** Then improve it, merge it into a stronger page with a 301, or remove it. Asking for indexing again and again changes nothing.

Never answer with more pages of the same kind. City pages, tag pages or "best X for Y" pages that swap one word are named in the [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) as doorway and scaled content abuse (checked 2026-12-31), and can pull down the good pages with them.

### 5. Title, description, headings

- **Title:** what this page is, in the words a searcher types, different on every page. Not "Home", not the slogan.
- **Description:** a reason to click that is true on the page. It is no ranking factor and may be replaced by text from the page.
- One clear `h1` with the same promise as the title.
- Change titles on pages that already have impressions first. Write down the date and the old text, compare clicks for the same searches after some weeks.

### 6. Sitemap

Only addresses that answer 200, are canonical and may be indexed. `lastmod` only when the main content really changed: a build that sets today's date on every page teaches the engine to ignore it. Google [ignores `priority` and `changefreq`](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) (checked 2026-12-31). A sitemap does not replace links: a page that no other page links to looks unimportant.

### 7. Structured data

It must describe what a visitor sees on that same page. It can earn a special display, and is no general ranking boost. Agents often add types from old advice, so open the [current list](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) before you write any. As of 2026-12-31:

- FAQ results are [no longer shown by Google](https://developers.google.com/search/updates) (removed in 2026). Questions on the page can still help readers.
- A business that marks up reviews about itself on its own site [gets no stars](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), also through a widget.
- Never write a rating, a review count, a price or an author that is not real and visible. This is the error to look for in generated markup.

Useful for most: `Organization` on the home page, `Product` with the same price as at checkout, `BreadcrumbList`, `LocalBusiness` for a place people can visit, together with a free business profile in the map services.

### 8. Changing addresses

Before the change: export the addresses that have clicks or links. Each gets one 301 to its closest new page. Everything sent to the home page counts as lost. Keep the redirects [at least a year](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) (checked 2026-12-31). Do not change design, texts and addresses on the same day: if traffic falls, nobody can tell why.

## A sudden drop

Compare the same weekdays, then ask in this order: Did the measuring break? Did a deploy happen that day (step 2 again)? One page, one group or the whole site? Fewer impressions, or the same impressions with fewer clicks? Is it the season? Only then think of a search engine update, and check its date on the official status page.

## Be honest about time

Google says that some changes work in hours and others take months, and to [wait a few weeks](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) before judging (checked 2026-12-31). Promise no position and no date. A new site that needs customers this month needs `skill:launch-sites` and direct contact, with search beside it.

Do not buy links, trade them in bulk or fill directories by the hundred.

## Report

*Broken link in the chain, the proof (address, header or report line), the fix, what to look at and when.* Then at most five more points in the order of the chain.

## Done when

- [ ] The first broken link is named with proof from the live site
- [ ] Important pages answer 200, are not blocked, have their own canonical and show their text without JavaScript
- [ ] A made-up address answers 404
- [ ] The sitemap holds only pages that should be found, and is submitted, or the user knows how
- [ ] No markup claims something that the page does not show
- [ ] The user knows the date to look again, and got no promise of a position
