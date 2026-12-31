---
name: zero-downtime
description: "Use when an update, database migration, server move or restart must not interrupt users, or when a deploy causes 502 or 503 errors, white pages, 'chunk not found', dropped uploads, a hanging site during a migration, or logged-out users. Also for 'rename a column in production', 'rolling' or 'blue-green' deploys, and 'can we deploy during the day'."
---

# Zero downtime

During a deploy the old and the new version are both alive: in two server copies, in open browser tabs, in queued jobs and in caches. So the question for each change is not "does the new version work" but "do both work at the same time, on the same data".

## First: is it worth it?

Look at the traffic. A small site with one copy can take a few seconds of restart in its quietest hour, announced. That is an honest answer. Go on with this skill when people pay, upload or work at all hours, or when the pause would be minutes. Fixing the order of database changes (below) pays off even for small sites, because that mistake breaks the site for longer than the restart.

## Steps

1. **List what the release changes**: code, database, form of queued jobs, cached data, sessions, public addresses, browser files. Each has its own trap below.
2. **Split it** until each release can run beside the one before it and the one after.
3. **Check the switch**: new copy starts, proves it is ready, gets traffic, old copy finishes its work, stops.
4. **Measure during a deploy** on staging with real settings, then live after a yes.

## The database: old code meets the new table

Renaming or dropping a column in the same release breaks the old copy at once. And it breaks the way back later: the previous version cannot start on the new table. Rename `name` to `full_name` like this:

| Release | Database | Code |
|---|---|---|
| 1 | Add `full_name`, empty allowed | Writes both, reads `name` |
| 2 | Copy old rows in small batches, then compare | No change |
| 3 | None | Reads `full_name`, still writes both |
| 4 | Remove any "must not be empty" rule from `name` | Stops reading and writing `name` |
| 5 | Drop `name` | None |

- The copying waits until **every** old copy is gone. Otherwise old code still writes rows with only `name`.
- Release 5 waits until nobody would go back to a version that uses `name`. One quiet release cycle is a good measure.
- Often the best answer is not to rename. Say so: five releases for a nicer word is a poor trade.
- Some frameworks list all known columns in each query, so an "unused" column still breaks when it is dropped. Take it out of the model in the release before.

**Locks are the second trap.** A table change that takes a millisecond can still wait behind one long query, and every later query then waits behind the change. The site hangs although "nothing runs". A lock timeout, indexes on live tables and filling old rows are in `skill:database-changes`. Time each statement on a copy with the real number of rows: an empty test table says nothing.

## The switch

- **Ready is not the same as started.** The ready check should say yes only when the app can serve a real page. Keep it apart from the "is it alive" check: if that one tests the database, a short database fault restarts every copy at once.
- **Finish open requests.** On the stop signal: stop taking new requests, finish the running ones, close, exit. The time allowed must be longer than the slowest normal request, such as an upload. Check that the signal reaches the app: a shell script as start command often swallows it.
- **The router learns late.** Traffic may arrive for some seconds after the stop signal. Wait a little before closing the door.
- **Room for two.** Old and new run together: memory and database connections must suffice for both. "Too many connections" only during deploys is this.
- **One copy only?** Start the new one on a second port, check it, switch the proxy with a reload (not a restart), then stop the old one.

## What people forget

| Still old | What goes wrong | Do |
|---|---|---|
| Open tabs | They ask for script files of the last build and get 404: white page | Keep files of earlier builds, for days and not minutes. Cache hashed files for long, the page itself hardly |
| Queued jobs | New worker cannot read an old job, or the reverse | New fields optional. Deploy the reader before the writer |
| Cached data | New code reads the old form and crashes | Put a version in the cache key. Do not empty the whole cache: the database gets all the load at once |
| Sessions | A new signing key logs everybody out | Accept old and new key for one session length |
| Forms sent by old pages | A renamed field is missing | Accept both names for a while |
| Payment callbacks | They arrive in the gap | Check the provider's list of failed deliveries after the deploy |

## Moving to another server

Lower the DNS time-to-live a day before, keep the old server answering, and let only one database take writes. Two databases that both take orders cannot be joined again by hand. If the data cannot be copied live, a short read-only phase is better than lost orders. Records: `skill:domain-and-dns`.

## Measure it

```bash
# A page that no cache answers. Stop with Ctrl+C.
while :; do
  echo "$(date -u +%T) $(curl -s -o /dev/null -m 5 -w '%{http_code} %{time_total}' "https://example.com/version?t=$(date +%s)")"
  sleep 1
done | tee probe.log
grep -vc ' 200 ' probe.log   # number of failed tries
```

Start it before the deploy and run it until the old copy is gone. Also start one slow request (an upload, a long export) just before the switch and see it finish. One try per second cannot see shorter gaps, and one computer does not show load. Say that with the result, and compare the server's own 5xx count for the same minutes.

## Stop and say so

- The release cannot be split: offer an announced pause with its length measured on a copy, and ask.
- No copy with real size exists: do not promise a duration.

## Done when

- [ ] For each change you can say what the previous version does with it
- [ ] The previous version can still start on the new database
- [ ] A probe ran through a whole deploy, and its failures, resolution and limits are in the report
- [ ] A slow request survived the switch
- [ ] Clean-up steps (drop column, remove double writing) are written down with the condition that allows them
