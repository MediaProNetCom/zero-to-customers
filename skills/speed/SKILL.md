---
name: speed
description: "Use when a site, page or app is slow: 'takes ages to load', 'bad speed score', 'Core Web Vitals failed', 'LCP', 'INP', 'CLS', 'the page jumps', 'slow since we have more data', 'the server is slow', or before a launch or campaign that brings many visitors."
---

# Speed

Slowness has one main cause at a time, and it is rarely the one people guess. Find which part of the wait is the longest, repair that, measure again in the same way. A list of ten tips applied without measuring makes the code worse and the page no faster.

## Steps

1. **Ask what is slow, for whom.** One page or all, first visit or every click, one customer with much data or everybody, since when. "Since Tuesday" means: look at what changed on Tuesday, not at the pictures.
2. **Get real visitor data** if there is any: [PageSpeed Insights](https://pagespeed.web.dev/) shows it above the lab result. Small sites often have none. Then the lab is all there is, and you say so.
3. **Measure the slow page yourself**, five runs, take the middle one, note device, network and place. A single run proves nothing.
4. **Find the longest part** with the tables below.
5. **Repair one thing. Measure again the same way.** No clear gain beyond the spread of the runs: take the change out.
6. **Set a guard** so that it does not come back: a limit on script size or a time in the tests.
7. **Report** before and after in one line, with how it was measured.

## The numbers

Good, for 75 of 100 page views, phones and computers apart ([web.dev](https://web.dev/articles/vitals), checked 2026-12-31):

| Measure | Good | It means |
|---|---|---|
| LCP | 2.5 s or less | The biggest thing in view is there |
| INP | 200 ms or less | The page reacts to a tap |
| CLS | 0.1 or less | Nothing jumps |

- **The score from 0 to 100 is a lab result of one simulated visit.** It is a tool for finding faults. Real visitors decide.
- Real visitor data covers [the last 28 days](https://developers.google.com/speed/docs/insights/v5/about). A repair from today shows fully in four weeks. Do not undo it after three days.
- With too few visitors the report shows the whole site instead of the page. Read the label.
- That data comes from Chrome, [without iPhones](https://developer.chrome.com/docs/crux/methodology). If your customers use iPhones, test on one.
- INP cannot be measured without somebody who taps. The lab shows blocking time as a stand-in.

## Which part is slow

First cut: how long until the first byte of the page arrives? Measure it for a page from the cache and one that is not.

**The first byte is late ([over about 800 ms](https://web.dev/articles/ttfb)): the server.** Do not touch pictures yet.

1. Count the database queries for this one page. A number that grows with the rows shown is the classic: one query per row. Load them together.
2. Take the slowest query and read its plan (`EXPLAIN ANALYZE`; it really runs the query, so use it on a copy for anything that writes). A full read of a large table for a few rows needs an index that fits the filter **and** the sort order.
3. Lists without a limit. "All orders" needs pages. Test with the amount of data you expect in a year, not with ten rows.
4. Calls to other services while the visitor waits: mail, exchange rates, maps. Do them after the answer, or keep the result.
5. Only the first call after a pause is slow: the server was asleep. That is a hosting setting.

**The first byte is fast, the main content is late (LCP).** Look at when its request starts and ends:

| Pattern | Cause | Repair |
|---|---|---|
| Request starts late | The picture is only known after a script or style sheet ran. Or it has `loading="lazy"` | In the HTML as `<img>` with `fetchpriority="high"`, never lazy. Only one per page |
| Request takes long | The file is too big for the place it is shown in | Right size for phones with `srcset`, modern format |
| Request done, picture still not shown | A script, a font or a fade-in holds it back, or a test or consent tool hides the page | Show it without waiting |

**The page is there but reacts late (INP).** Record one real tap in the browser's performance view with the processor slowed down. Mostly it is outside scripts (chat, ads, tag managers), or one big re-draw of a long list. Remove a script and measure: that shows its price. The user decides whether the chat is worth it.

**It jumps (CLS).** Pictures and embeds without width and height, banners inserted above the content, a fallback font of another width. It also happens after the load, so scroll and wait.

**Every click is slow, also "back".** Look in the browser tools under back/forward cache. `Cache-Control: no-store` and `unload` handlers can [switch it off](https://web.dev/articles/bfcache) (checked 2026-12-31). Keep `no-store` on private pages.

## Caching can leak

The worst speed fault is not slowness. It is showing Anna's account to Ben because the page was stored for all.

- Store for all only what is the same for all. With a login, cart, name, or a `Set-Cookie` in the answer: `private` or `no-store`.
- Prove it: open the page as customer A, then as B, then without login, from the same place. Read `cache-control`, `age` and the cache header of the network in front.
- Decide **before** caching how an old copy goes away after a change. A price that is wrong for an hour is a complaint. The rule "every write clears its page" needs a test.
- A cache in front of a slow query hides it until the cache is empty, mostly at the busiest moment. Repair the query first.

## Leave alone until measured

Changing the framework, a bigger server, rewriting to save a few kilobytes, preloading many files (then nothing has priority), compressing pictures that are already small. A bigger server does help when memory or processor are really full: show it.

Load tests hit real systems and can cost money. Ask first, and run them against a copy.

## Done when

- [ ] The slow part is named, with a measurement that shows it
- [ ] Before and after: same page, same method, middle of five runs
- [ ] Changes without a gain were taken out
- [ ] After any caching change, two accounts and one visitor without login were tested
- [ ] The report says whether the numbers come from real visitors or from the lab
