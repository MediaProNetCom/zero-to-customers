---
name: monitoring
description: "Use when setting up uptime checks, alerts, error reporting, health checks or logs for a live site, or when 'customers told us before we knew', 'the check was green but nobody could order', 'the nightly job stopped and nobody noticed', 'too many alerts', or before the first paying customer. Also for certificate, domain and disk warnings."
---

# Monitoring

Monitoring has one job: a person learns of a fault before customers tell them, and knows what to do. The two usual failures are silence that looks like health, and so much noise that nobody reads it.

## Steps

1. **Ask what hurts most** if it breaks for an hour: orders, bookings, login, a report. That gets the first check, not the processor load.
2. **Set the small set** (below). Stop there for a small site.
3. **Give each alert an action.** Write the sentence "when this comes, do ...". No sentence, no alert: put it in a weekly look instead.
4. **Break each thing on purpose** and wait until the alert is on the phone. Write beside each alert how to cause it. Ask before you do this on a live system; a wrong expected text in the check is the harmless way.
5. **Tell the user what is not watched.**

## The small set

| Check | How | What it catches that others miss |
|---|---|---|
| Site from outside | From another company's network, every 1 to 5 minutes, looks for a **word that only the working page has** | Error pages and empty pages that answer 200 |
| The money path | A test user goes to the last step before payment, several times a day | "Green all day, nobody could order" |
| Real results | Orders, signups or paid invoices per time window, against the usual | Everything the scripted path does not try, such as one broken card type |
| Signs of life | Each timed job reports success. An alarm comes when the report is **missing** | Jobs that no longer start |
| New errors | Error reporting in server and browser, grouped, with the version | Faults only some visitors have |
| Dates | Certificate and domain end, 21 and 7 days before | Quiet failure of automatic renewal |
| Space | Days until the disk is full | A full disk stops the database |

## Three states, not two

Every check has the answers **good, bad and unknown**. "Unknown" must be visible and must alarm if it lasts. Typical ways in which it turns into a false "good":

- "The job mails us when it fails." It also sends nothing when the server is off, the timer was removed or the mail is broken.
- A script counts errors in a log. The log has moved, so it counts zero.
- The query failed, the code turned that into an empty list, and the empty list means "no problems".
- The dashboard shows the last value, which is three weeks old. Show the age beside each number.

So: report success from the **last** line of a job, with a number (rows copied, mails sent). Ran and did nothing is a third result.

## When has "no orders" a meaning?

Choose the window from the shop's own numbers. If about 7 orders are normal in a window, a window with none happens by chance less than once in 1,000 (random arrivals: e to the power of minus 7). With 2 normal orders it happens in about 1 of 7 windows, which is noise.

- 70 orders a day, evenly spread over 14 hours: a window of 90 minutes, during those hours.
- 3 orders a week: this check is useless. Use the scripted path, and say so.

Take nights and weekends apart, and count from the database, not from the analytics tool.

## When to wake somebody

| Level | When | How |
|---|---|---|
| Now | Customers cannot pay, log in or see the site; data is being lost | Phone, also at night, only if somebody has agreed to act |
| Today | Backup is missing, certificate ends in 7 days, errors of a new kind | Message |
| Weekly | Slow growth, warnings | One list |

- Ask for 2 or 3 failures in a row, and from two places where the tool can do it. One failed try is often the network between.
- Alarm on what the customer feels (errors, slowness), not on load. High load with quick answers is a server that earns its money.
- For slowness take the slowest 5 percent and not the average. The average hides them.
- One cause, one message. If the database is down, twenty alerts hide the one that counts. Send "good again" too.
- An alert that was ignored three times is wrong. Change its limit or delete it.

## Traps

- **The watcher lives in the house it watches.** A monitor on the same server, or alerts by the same mail service, fail with it. Use another company for the outside check and a second channel.
- **The health address that restarts everything.** "Is the process alive" must not test the database: a short database fault then restarts all copies. Make a second address for "can it serve customers" and let only the monitor use it.
- **A cache answers.** The check sees a stored page while the app is down. Test one address that is never cached.
- **Checks that spoil the numbers.** Mark the test user and leave it out of analytics and revenue. The path must stop before payment or use the provider's test mode in a test system.
- **Secrets in logs.** Error reports copy forms, headers and addresses. Filter passwords, tokens and card data before sending them (`skill:secrets-safety`).
- **Disk by percent.** 90 % of a large, quiet disk is fine, 60 % that grows 10 points a day is not. Use growth.

## Stop and say so

- Nobody can react at night: do not set up night alarms. Say what the site does by itself until morning.
- You could not trigger an alert: call it "set up, not tested".

## Report

One table: what is watched, limit, who is told and how, what to do, date of the last test. Then a line "not watched".

When an alarm comes: `skill:incident`. When backups are the gap: `skill:backups`.

## Done when

- [ ] Each alert was seen on the real device after a fault made on purpose
- [ ] Each timed job raises an alarm when it does **not** run, shown by stopping one
- [ ] The outside check fails on an error page that answers 200
- [ ] No check runs only on the machine it watches
- [ ] Each alert has its action in writing
