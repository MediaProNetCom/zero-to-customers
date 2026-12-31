---
name: database-changes
description: "Use when adding, renaming, removing or filling a column or table, adding an index, a unique rule or a foreign key, writing or running a migration, correcting data in a live database, or when 'the migration hangs', 'the site froze during the deploy', 'migration failed halfway' or test and live databases differ."
---

# Database changes

A migration is tested on an empty table and runs on a full one, while customers use it and while the **old** code is still running. Those are the three things to design for. Everything here is written for Postgres first, with MySQL where it differs.

## Steps

1. **Learn the size and the load.** Row count and size of each table that is touched, and whether it is written to all day. You may read this from the live system if you have read access. If not, ask. "I assume it is small" is how sites freeze.
   Under about 100,000 rows and little traffic most changes take well under a second: use the simple way with a lock timeout and say so. Do not build five steps for a table with 300 rows.
2. **Classify the change** with the table below.
3. **Check it against old code.** During a deploy the old version runs beside the new one, and after a rollback it runs alone. Ask: does the version that is live now work with the new database? If not, split the change.
4. **Write it as a migration file**, also for data corrections. A fix typed into the live console is missing in every other copy and nobody can review it.
5. **Try it on real size**: a restored backup, or a table filled with as many rows. Write down how long it took.
6. **Ask before running on live**, with the shape in "Report". Then watch it and check the result with a query.

## Which way

| Change | Safe in one step? | Do it like this |
|---|---|---|
| New table, new column that may be empty | Yes | With a lock timeout |
| New column with a fixed default | Yes on current Postgres and MySQL 8 | A **changing** default (random id, current clock time) rewrites the whole Postgres table: add it empty, fill in batches |
| Index on a busy table | No | Postgres: `CREATE INDEX CONCURRENTLY`, outside a transaction. Most migration tools open one: switch that off for this file |
| Required (`NOT NULL`) | No | Add a check that is `NOT VALID`, validate it, then set `NOT NULL`, then drop the check |
| Foreign key | No | Add as `NOT VALID`, validate in a second migration. Index the column too, Postgres does not do it for you |
| Unique rule | No | First count duplicates and ask which row wins. Then a unique index built concurrently |
| Rename column or table | No | Add new, write both, copy, read new, drop old in a later release |
| Change the type | No | Like rename. In MySQL a type change copies the table and blocks writes |
| Remove a column | No | First release code that no longer names it, also in `SELECT *` mappings and reports. Drop in a later release |
| Fill or correct many rows | No | Batches, see below |

Sources, checked 2026-12-31: [Postgres ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html), [Postgres CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html), [MySQL online changes](https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html). Look up the version that is really running. In MySQL write `ALGORITHM=INSTANT` or `ALGORITHM=INPLACE, LOCK=NONE` into the statement: it then fails at once instead of quietly blocking.

## Why a fast statement freezes a site

`ADD COLUMN` needs a full lock for a few milliseconds. If a report has been reading the table for four minutes, the statement waits, and **every later query waits behind it**. The site is down although nothing is running. So:

```sql
SET lock_timeout = '3s';
ALTER TABLE orders ADD COLUMN status text;
```

It gives up after 3 seconds, customers notice a hiccup at most, and you try again some seconds later. If it fails several times, look for the blocker in `pg_stat_activity` (oldest `xact_start`). Often it is a forgotten open transaction. Ask before ending somebody's session.

## Filling old rows

1. First make **new** rows right: code or a default that sets the value. Otherwise you never finish.
2. Go through the primary key in batches of 1,000 to 10,000 rows, one transaction each, with a short pause. One large `UPDATE` holds locks on every row until the end and swells the table.
3. Write only where it is needed (`WHERE country IS NULL AND id > ...`), so that stopping and starting again does no harm.
4. Watch the replica delay and the error rate. Slow down when they rise.
5. Count what is left. Rows that match no rule go in a list for the user. Do not invent a value.

## When it went wrong

- **A concurrent index failed:** it stays behind as `INVALID`, slows every write, and a unique one can still refuse rows. Drop it, then build again. `CREATE INDEX ... IF NOT EXISTS` finds the broken one and reports success.
- **Failed halfway:** Postgres can undo most structure changes in a transaction. MySQL commits each one, so half of the file is done. Look at what exists before running it again. One structure change per file avoids this.
- **"Down" migrations:** dropping the new column also drops what customers wrote since. On a live system going forward with a new migration is nearly always safer.
- **Two people, two migrations:** same number or wrong order. Never edit a file that already ran somewhere, add a new one.

## Data corrections

Run the `SELECT` with the same `WHERE` first and show the count. Copy the old values into a side table in the same migration, with a date to remove it. Put the expected count into the file and let it fail when the number differs, because data moves between your look and your change.

## Stop and ask

- Before anything that runs on the live database.
- Before a drop, a delete or a type change that loses detail: needs a backup that was restored once (`skill:backups`), and a yes for that exact step.
- When the running time on real size cannot be measured. Say so, do not guess a number.

## Report

> **Change:** ... **Table:** rows, size **Blocks:** reads / writes / nothing, for how long (measured on ...) **Works with the old code:** yes / no **Way back:** ... **Steps left for a later release:** ...

## Done when

- [ ] The change is in a migration file and ran on a copy with real size, with the time written down
- [ ] The code that is live now works with the database before and after
- [ ] Every statement that needs a full lock on a busy table has a lock timeout
- [ ] After the run a query proved the result, and no invalid index or unvalidated rule is left
- [ ] Later steps (drop the old column) are written down where the user will find them

Swapping the running app itself is in `skill:zero-downtime`. Designing tables is in `skill:data-model`.
