---
name: incident
description: "Use when a live site or service is down, slow, showing errors, losing orders or leaking data right now: 'the site is down', '502', 'customers cannot pay', 'it broke after the deploy', 'we were hacked', 'someone sees other people's data'. Also for writing the message to customers and the review afterwards."
---

# Incident

First make it stop hurting, then find out why. And do not name a cause before it has been tested against something that works: the first strange line in the log was often there yesterday, too.

## Steps

1. **See it yourself, from outside**, in one minute: which address, which action, for whom, since when. "Down" may be one page, one country or one browser. Also check the status pages of host, payment and DNS providers.
2. **Is data leaking or being destroyed?** Then go to "Data in danger" first.
3. **Ask what changed** shortly before the start: deploy, settings, database change, certificate, DNS, a timed job, an unpaid bill, a campaign, a provider. Use times from logs, not from memory, in one time zone.
4. **Save evidence in two minutes, then lower the harm.** A restart deletes the best evidence. Save first: running processes, memory, open database queries, the last log lines, the version.
5. **Lower the harm** with the table below, after a yes from the user. Say what it does and how to undo it.
6. **Look for the cause** by comparing (below).
7. **Check from outside** that the failing action works, and that it still works after the time it needed to break.
8. **Repair what was left behind**: paid but not stored orders, unsent mails, jobs that ran twice.

Keep a list with times from the first minute: seen, done, result. One person decides, one change at a time. With two changes at once you do not know which one helped, or which one did new harm.

## Lower the harm

First row that is true:

| Situation | Do | First check |
|---|---|---|
| Started right after a deploy | Go back to the previous version | Did the deploy change the database? If the old code cannot read it, switch the function off instead |
| One function is broken | Switch off that function, keep the rest | Nothing else needs it |
| Overload | Cut the cause: block the noisy visitor, pause heavy jobs, serve stored pages | Is it real customers? Then do not block, reduce |
| Disk full | Delete or move old logs and builds | Never database files, also not those named "log" |
| Database at its connection limit | End the oldest stuck query | What it does. Ending a large write can take long to undo |
| A provider is down | Show an honest message, collect orders for later | Is there a second way to pay? |
| Unknown, and it gets worse | Restart one part, after saving evidence | It may hide the cause. Note that it was only a restart |

**A dangerous helper:** many programs try again at once when something is slow, and so multiply the load. If the site falls again right after each restart, let traffic back in slowly.

## Find the cause by comparing

A cause must explain why it is broken **here and now** and works **there or before**. Take the nearest healthy partner:

| Compare | Ask |
|---|---|
| The same hour yesterday or last week | Was this log line, this load, this slow query there as well? Then it is not the cause |
| Another copy or server | What differs: version, settings, memory, time? |
| Another page | What does the broken one use that the healthy one does not? |
| The same request without cache, proxy or login | From which step on does it fail? |

Then make a test that could prove you **wrong**: "if it is the database, a page without the database must be fast." Write each guess as *guess, test, result*. Say "probable" until the fault went away because of that one change, or came back when it was undone.

Often taken for the cause, though only a result: "connection reset", "timeout", "too many connections", high load. Ask what made them.

## Data in danger

1. Close the hole: switch off the function or the access. For this a short outage is right.
2. Keep the logs and take a copy of the system before you clean. Do not delete the attacker's files first.
3. Replace secrets that may have been seen, at the provider. End all sessions. See `skill:secrets-safety`.
4. Find out from the logs who opened what. If the logs cannot show it, say "we cannot rule it out". Never write "no data was accessed" because you found nothing.
5. A server that was broken into is rebuilt from clean sources. You cannot be sure that you found every back door.
6. **Law.** For personal data in the EU, the authority must in general be told within 72 hours after you become aware, unless a risk is unlikely, and the people concerned if the risk is high ([EDPB guide](https://www.edpb.europa.eu/sme-data-protection-guide/data-breaches_en), checked 2026-12-31). Write down when you learned of it. Other countries have other rules. Tell the user now, and send them to a lawyer or the authority. You do not decide this.

## Tell the customers

When more than a few people notice, write early. The first message needs no cause:

> Since about 09:10 UTC, payments on our site fail. Browsing works. If you tried to pay, please do not try again: we are checking whether you were charged. Next update by 10:00 UTC.

- What does not work, since when, what they should do, when the next message comes. Keep that time, even if there is nothing new.
- No guess about the cause, no "only a few customers", no blame, no promise about when it ends.
- Text for the user to approve. Publish only after a yes.

## Afterwards

Within a few days, one page: what customers felt and for how long, the times, cause with its proof, what made it worse, how it was noticed. Then at most three changes, each with a person and a date. "Be more careful" is not one. The best question: *what would have shown this to us earlier?* That goes into `skill:monitoring`.

## Stop and say so

- No access to logs or server: list exactly what to look at and send back. Do not fill the gap with a likely story.
- The fault ended by itself: the state is "gone, cause unknown", and a check that catches the next time.

## Report during the incident

*Now:* what works and what does not. *Done:* the last action and its result. *Next:* one step, and what you need a yes for. *Known / not known.*

## Done when

- [ ] The action that failed was repeated from outside and works
- [ ] It has stayed well for longer than it took to break
- [ ] The cause is shown by a test or a comparison, or is called unknown
- [ ] Orders, payments and mails from the time of the fault were compared and repaired
- [ ] Emergency changes were undone or written down
