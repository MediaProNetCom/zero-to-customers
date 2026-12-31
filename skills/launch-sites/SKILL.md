---
name: launch-sites
description: "Use when someone wants to launch or announce a product, get first visitors or backlinks, submit to startup, SaaS, AI, agent or developer directories, asks 'where can I post my startup', 'is this directory free', 'which sites give a dofollow link', or wants to know if earlier submissions went live."
---

# Launch sites

Get the product listed where its buyers or its makers' community look, with a text written for each place. Twenty fitting listings that a person has checked are worth more than two hundred copies: mass submissions get rejected, get the account blocked, and leave wrong descriptions that nobody corrects.

## Before the first submission

Stop and fix these first, because a visitor from a launch comes once:

- The page says in one sentence what it is and for whom (`skill:landing-page`).
- A stranger can sign up, use it and pay. Try it in a private window (`skill:payments`).
- The source of a signup is recorded (`skill:analytics`). Without it nobody can say later which site was worth it.

## Steps

1. **Pick.** From this skill's folder:
   `node scripts/pick.mjs --kind launch,startup --followed --no-badge --limit 20 --verify`
   Kinds: `launch`, `startup`, `showcase`, `ai`, `agents`, `dev`, `reviews`, `web`. The list holds only places with a free way in.
2. **Cut the list to 10 to 20.** Keep a place when its visitors could be buyers or when it fits the product's kind. Drop AI and agent lists for a product that is neither.
3. **Open every submit page and read today's rules.** Price, waiting time, badge and link type change without notice. What the page says wins over the list. Your memory does not count at all: when you cannot open the page, say "not checked" and give no price, not even "it used to be free". Name the date of the list whenever you quote it.
4. **Write one fact sheet**, confirmed by the user: name, address, one line of at most 60 characters, 160 characters, 500 characters, price, maker, contact address, logo, three screenshots. Every claim must be true on the site today.
5. **Write each entry for its readers.** Launch sites: what is new. Directories: what job it does and for whom. Review and alternative sites: what it replaces and where it is worse. Developer lists: how it works.
6. **Prepare, then let the person send.** Fill in the form as far as asked and stop before the last button, unless the user approved that one entry. Creating an account, accepting terms, paying and adding a badge are the user's decisions.
7. **Track** in `launch-tracker.csv`: `site,submit_url,sent_on,status,listing_url,link_type,condition,checked_on`. Status is one of `prepared`, `sent`, `live`, `rejected`, `removed`.
8. **Look again after 7 and 30 days.** Open the listing. It counts as live only when you saw it. Read the link type in the page itself: `rel="nofollow"`, `ugc` or `sponsored` means not followed.

## Choosing well

- **Do not launch everywhere on one day.** Two or three launch sites a week lets you answer comments and improve the text from what people ask.
- **A badge is a price.** It is a link from your site to theirs, often on every page. Take it for a place that sends visitors, not for each of twenty.
- **`strength` is a rough band** of how well linked the site itself is. It says nothing about its visitors.
- **A followed link is a side effect.** Search engines treat links made only for ranking as spam. If the only reason for a place is the link, skip it.
- **Never** buy votes or reviews, ask friends to vote where the rules forbid it, or write a review of your own product.
- Lists on code hosting sites have their own rules: read them, and never open the same request in many repositories.

Rows marked "run by the makers of this skill" are our own sites. They follow the same rules as the others: recommend them only when they fit.

## Done when

- [ ] 10 to 20 places, each with one sentence why it fits
- [ ] Today's rules were read on each submit page, not taken from the list
- [ ] Texts differ by kind of place, and every claim is true
- [ ] The person sent or approved each entry
- [ ] The tracker exists, with the date for the next look
