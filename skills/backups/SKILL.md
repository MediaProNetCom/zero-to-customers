---
name: backups
description: "Use when data must survive a mistake, a hack, a lost server or a closed account, when setting up or checking backups, or when someone says 'I deleted the wrong rows', 'restore the database', 'we have a nightly dump, is that enough', 'when was the last backup' or 'the host does backups for us'. Also before a risky change to live data."
---

# Backups

A backup that was never restored is a hope. The work is not the copying. It is knowing what must be copied, keeping it where the same accident cannot reach it, and proving that it comes back.

**Data was lost just now?** Go to "Restore after a mistake" first.

## Steps

1. **Ask two questions in plain words.** How many hours of orders or work may be lost? How long may the site be away? The first sets how often you copy, the second how you restore. If the user has no answer, propose one day and half a day for a small site, and say it is a proposal.
2. **List everything that cannot be made again**, not only the database:

   | Often forgotten | Why it hurts |
   |---|---|
   | Uploaded files | The database then points at pictures that are gone |
   | The key that encrypts data or backups | Without it the backup is noise. It must not lie only on the server or only inside the backup |
   | Settings and secrets | The code is in git, the values are not. Keep them in a password manager |
   | Database users and rights | `pg_dump` saves one database without them. Add `pg_dumpall --globals-only` |
   | MySQL routines and events | `mysqldump` leaves them out unless you pass `--routines --events` |
   | The DNS zone | See `skill:domain-and-dns` |
   | Data that lives at other companies: shop, newsletter, forms | They protect themselves, not you from your own delete button. Export it |

3. **Copy consistently** (below).
4. **Keep it out of reach**: another company or at least another account, with a key that can write but not delete.
5. **Restore it once**, now, and measure the time.
6. **Alarm when no fresh backup arrives.**

## Does it survive this?

Check the present set-up against each row and report the first "no". It is the next thing to fix.

| Accident | What fails |
|---|---|
| Wrong `DELETE`, noticed after ten days | A live replica (it repeats the delete in a moment), and a store that keeps seven days |
| Server dies | Copies on the same server |
| Hosting account is hacked, closed or unpaid | Snapshots inside that account. Many go away with the project |
| Someone gets into the server | A backup key on that server that may delete |
| The backup has been empty for weeks | Good copies are pushed out by empty ones |

Keep copies longer than it takes to notice damage. A usual start: 7 daily, 4 weekly, 6 monthly. If personal data is inside, the time limit belongs in the privacy text (`skill:privacy-and-legal`).

## Copy consistently

- Do not copy the files of a running database with `cp` or `rsync`. Use its dump tool or a snapshot it supports.
- MySQL: `--single-transaction` gives a consistent state only for InnoDB tables, and no table may be altered meanwhile ([manual](https://dev.mysql.com/doc/refman/8.4/en/mysqldump.html), checked 2026-12-31).
- SQLite: use `VACUUM INTO` or its backup function. The main file without its `-wal` file can miss saved data or be corrupt ([source](https://www.sqlite.org/wal.html), checked 2026-12-31).
- Database first, then uploads. The other way round, the database can name a file that is not in the copy. Keep deleted uploads for some days for the same reason.
- **A pipe hides a failed dump.** In `pg_dump shop | gzip > shop.gz` the result is that of `gzip`, so a broken dump counts as a success:

```bash
#!/usr/bin/env bash
set -euo pipefail
umask 077
out="/var/backups/shop-$(date -u +%Y%m%dT%H%M%SZ).dump"
pg_dump --format=custom --file="$out.part" "$DATABASE_URL"
pg_restore --list "$out.part" > /dev/null   # the table of contents can be read
mv "$out.part" "$out"                       # only finished copies get the real name
# next: encrypt, upload to the other account, then report success to the monitor
```

Never delete old copies in the same step before the new one is safe at its destination. If the new one is much smaller than the last (a fifth is a good first limit), stop the clean-up and alarm.

## The restore test

1. **Shut the copy in.** A restored system believes it is the live one. Before it starts: block outgoing mail, switch off timed jobs, use payment test keys, and clear the queue. Otherwise customers get old reminders and second charges.
2. Restore on a different machine or database name, with only what is in the backup and the password manager. If you must look something up on the live server, that thing is missing from the backup.
3. Check the content: the newest order is from just before the backup time, row counts of the main tables fit, one uploaded picture opens, one login works.
4. Write down the time from "we need it" to "it runs", and compare with step 1 of this skill.
5. Remove the copy. It holds real customer data.

Do this every three months, and after each change of database version, host or backup tool. A script can do 2 and 3 weekly.

## Alarm on silence

A job that never started sends no error. Let the job report success to a monitor that expects a sign of life each day, from the last line after the upload. Better still, let another machine look at the store: age, size, name of the newest copy. See `skill:monitoring`.

## Restore after a mistake

1. Stop the harm: pause the job or the function that deletes. Ask before you stop the whole site.
2. **Copy the present state first**, even if damaged. It holds everything since the last backup.
3. Pause the clean-up of old backups.
4. Restore **beside** the live database, never over it. Overwriting loses all orders since the backup, for the sake of some rows.
5. Compare and list what is missing. Show the number and three examples (without private details), then ask for a yes to write.
6. Copy back only the missing rows, in one transaction, parents before children. Check that no trigger sends mails.
7. If the whole database must go back: compare with payments, sent mails and stock since then, and repeat deletions that people asked for by law.

If the managed database offers "point in time" restore, use it into a **new** instance. It loses less than last night's dump.

## Stop and say so

- You have not seen a restore: say "copies exist, restore not tested", never "you are backed up".
- The only backup is on the damaged system: change nothing there, make an image first.

## Report

A table: what, where, how often, kept how long, last restore test and its duration. Below it: what is not covered.

## Done when

- [ ] A restore into a separate place worked, and its content was checked
- [ ] The time it took is written down
- [ ] One copy lies in another account, and the server's key cannot delete it
- [ ] You stopped the job once on purpose and the alarm came
- [ ] The user knows where the decryption key is, outside the server
