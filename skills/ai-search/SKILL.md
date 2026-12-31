---
name: ai-search
description: "Use when someone wants to be named, cited or recommended by AI assistants and AI answers in search, asks about GEO, AEO, llms.txt, AI crawlers in robots.txt, blocking AI training, or says 'the AI does not know my product', 'it says something wrong about us' or 'my competitor is recommended and I am not'."
---

# AI search

An assistant names you for one of two reasons: it **looked you up just now** in a search index, or it **remembers you** from training. You can influence the first within days or weeks, with pages that can be fetched and checked. The second follows, slowly, from what others write about you. There is no secret file for either.

## Steps

### 1. Clear away the myths first

Google says of its own AI answers ([guide, updated 2026-12-02](https://developers.google.com/search/docs/appearance/ai-features), checked 2026-12-31): a page must be indexed and allowed to show a snippet, and that is the technical bar. It ignores `llms.txt`, needs no special markup, no chopping into small pieces and no text rewritten for machines. Making a page for each variation of a question falls under its spam rules.

Other services can use such files. If the user wants `llms.txt`, it is a five-minute extra and comes last. Never sell it as the solution.

### 2. Can the page be fetched?

`skill:search-basics` comes first: a page that search cannot index will rarely be cited. Then the points that matter more here:

- **The facts must be in the raw HTML.** `curl -s https://example.com/pricing | grep -i "a price from the page"`. Many AI crawlers do not run JavaScript, so a price table that loads later does not exist for them.
- **Look for a block nobody chose.** CDN and bot protection products can block AI crawlers by default. robots.txt then looks open, and the server still answers 403. Look in the CDN settings and the server log for the crawler, and test from outside. A test with a copied crawler name can be refused only because your address is not the real one: the log decides.
- **Facts in pictures, PDFs or behind "contact us"** are not read or not found.

### 3. Decide about crawlers, do not guess

There are three kinds, and one provider may run all three under different names:

| Kind | Blocking it means |
|---|---|
| Collects pages for training | Less use in future models. No effect on today's search answers if the search crawler stays allowed |
| Builds a search index | You disappear from answers with sources |
| Fetches a page because a user asked | The assistant cannot open your link. Some of these do not follow robots.txt |

Ask the user which of the three they want; it is a business choice. A shop usually wants all three, a publisher may refuse the first. **Read the names on each provider's official crawler page today.** Names change, and lists copied from blogs hold dead ones. Write the date as a comment into robots.txt.

- A group for one crawler replaces the `*` group, it does not add to it. If `*` blocks `/admin` and you add a group for one bot, repeat `/admin` there.
- robots.txt is a request, not a lock.
- Google has a separate switch: Search Console, Settings, Search generative AI. The [default is included](https://support.google.com/webmasters/answer/16908024), and it does not control training (checked 2026-12-31). If a site is missing from AI answers only, look there: someone may have switched it off.
- `nosnippet` also removes the normal snippet. Do not use it by accident.

### 4. Give an answer something to quote

Assistants already know the general advice and need no source for it. They cite what they cannot know: **your own facts.** Check that these exist as text, each on one clear page:

1. One plain sentence: *[Name] is a [kind of thing] for [whom] that [does what].* The same words on the home page, the about page and every profile. "Reimagine your workflow" cannot be matched to any question.
2. Price with currency, period and date. Limits. What it does not do.
3. Who is behind it: legal name, place, contact, since when.
4. Something only you have: measured data with the method, a worked case with permission, a test with its faults.
5. An honest comparison that says when the other product is the better choice. A page where you win every row is neither believed nor quoted.

Put the answer directly under the heading that asks the question, and let it make sense alone: "It costs that too" is useless when lifted out. Do this for readers; it also helps machines.

**Never invent a number to be quoted.** It spreads, gets your name attached, and you cannot take it back.

### 5. Be named elsewhere

For "best X for Y" the assistant mostly repeats lists, reviews, forums and comparisons. Your own page saying you are the best counts little.

- Ask the real buying questions (step 6) and write down **which pages are cited**. These are your list: ask to be included or corrected, with facts and your interest stated.
- Real profiles where your kind of product is compared (`skill:launch-sites`), with the same name, sentence and price everywhere. Old prices on forgotten profiles are a common source of wrong answers.
- Answer in communities under your own name, and say that it is yours. No paid mentions without a label, no invented users, no bought reviews.

### 6. Measure without fooling yourself

One question asked once proves nothing: the answer changes with wording, day, place and the memory of the account.

- 10 to 20 questions as buyers ask them, most **without** your name. "What is Example?" only tests whether it can look you up.
- Each at least 3 times, new chat, memory off, no login where possible, on the assistants your customers use.
- Note: date, assistant, question, named yes or no, what was said, sources cited, wrong facts.
- Report as counts, "named in 4 of 45 answers", and repeat monthly with the same questions. A move from 4 to 6 is noise.
- Also read the AI reports in Search Console and [Bing Webmaster Tools](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) (both seen 2026-12-31). A citation is not a visit, and a visit is not a customer: count signups by source in `skill:analytics`, and add "How did you hear about us?" because many assistants send no referrer.

### 7. A wrong statement about you

Find its source first: open the cited pages. Fix your own page, then old profiles, then ask the third party for a correction. Then use the feedback button of the assistant. Without a cited source it comes from training: put the right fact on a clear page, and tell the user that it can take until a new model.

## Report

*What blocks fetching now, the crawler decision, the missing facts, the cited pages to approach, the first measurement with its count.* One next step on top.

## Done when

- [ ] Main facts were seen in the raw HTML of the live page, and no unwanted block is left at the CDN or in robots.txt
- [ ] The user chose about training, search and user fetches; crawler names come from official pages with a date
- [ ] Every number offered for quoting has a real source
- [ ] A dated first measurement exists with questions, runs and sources, or the user has the ready list to run
- [ ] Nobody was promised a recommendation
