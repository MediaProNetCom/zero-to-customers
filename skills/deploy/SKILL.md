---
name: deploy
description: "Use when a site or app should go online, be published, hosted, released or updated, or when it 'works on my laptop but not online', shows the old version after a deploy, calls localhost in production, loses uploads after each release, or when a deploy makes the live site slow or takes it down. Also for rollback and staging questions."
---

# Deploy

A deploy is finished when a visitor gets the new version and you know how to give them the old one back. Most trouble comes from three gaps: the build shares a machine with the live site, the online environment differs from the laptop, and nobody has tried the way back.

## Steps

1. **Take the smallest hosting that fits.** First row that is true:

   | The project | Where |
   |---|---|
   | Pages only, no login, no database | Static hosting. No server to maintain |
   | One app, no long-running work | A managed platform that builds from the repository |
   | Background jobs, sockets, files on disk, or a bill that grows with every request | A managed platform with lasting processes, or a server of one's own |
   | Own server | Only if somebody will install security updates and answer when it is down. Ask who |

   A shop builder or content system that already hosts itself needs none of this: use its own publish and restore functions.
2. **Read what differs online** before the first deploy, in the table below. Check each row in the code, not from memory.
3. **Build somewhere else.** Use the platform's builder or a CI job, and move the finished result to the server. The same tested result goes to staging and to live. If the build runs twice, you tested something else than you shipped.
4. **Plan the way back** and write it down before going on: the exact command or button, how long it takes, and what it does not undo (the database, sent mails, charged cards). If it needs a new build, keep the previous result ready to start instead.
5. **Ask for a yes.** Name the version, what changes for users, whether the database changes, and the way back.
6. **Deploy, then check from outside** (next section). Watch the error rate for as long as the usual visitor needs to go through the main path once, at least 15 minutes.
7. If a check fails: go back first, look for the cause second. Repairing forward on a broken live site is right only when the way back is worse, for instance after a database change old code cannot read.

## Never build on the live server

A build can take more memory than the site itself. On a small server the system then swaps, or stops the largest process, which may be the site or the database. The deploy log can still say "success".

If it cannot be moved off the server today:

- Measure one build elsewhere first: `/usr/bin/time -v <build>` on Linux prints "Maximum resident set size". This counts the largest single process, so parallel workers come on top.
- Go on only if free memory (`free -m`, column "available") is well above that peak. Twice is a sensible start, as visitors need memory at the same time.
- Put a hard limit on the build (a memory limit of the service manager or container), so the build dies and not the site.
- Build into a new folder. A build that empties the folder in use breaks the site while it runs.

Swap space prevents the kill, not the slowness. It is no fix.

## What differs online

| Trap | How it shows | Test |
|---|---|---|
| Values fixed at build time. Many frontend tools copy public settings into the browser files while building | The browser calls `localhost` or the staging address. A restart with the right setting changes nothing | Search the built files for `localhost`. Fix: build again with the right value |
| The disk is replaced on each deploy | Uploads, a file database or sessions vanish | Upload a file, deploy again, open it. Fix: `skill:file-uploads` or a lasting volume |
| Upper and lower case in file names | "Module not found" only online | Compare the import with the real file name |
| The app listens on `127.0.0.1` or a fixed port | The platform says "unhealthy", the log looks fine | Listen on `0.0.0.0` and the port the platform gives, inside a container or platform. On one's own server behind a proxy, `127.0.0.1` is right |
| Two copies run the same timer | Mails and charges go out twice | Count the copies. Run jobs in one place or take a lock |
| Staging uses live services | Test orders charge real cards, test mails reach customers | Compare the settings by name, never print the values |
| The staging block for search engines goes live | The site leaves the search results weeks later | Look for `noindex` in headers and page, and at `robots.txt` |
| The process ends with the login session or a reboot | Works until tonight | Reboot once before the first customer |

## Check from outside

"Deployed" in the tool only means the tool is content. Check in this order:

1. **Is it the new version?** Put the commit id in a header or a `/version` address and read it on the public address. Without that, a cache or an old copy can show you the past. With several copies, ask about ten times: all must answer the same.
2. **The main path as a stranger**: private window, real address, on to the last step before money moves. A 200 from the home page proves only the home page.
3. **One page that reads and one action that writes** to the database.
4. `skill:site-check` for leaked keys, https and broken links.

## Which skill next

- Visitors must not notice the switch, or the release changes the database: `skill:zero-downtime`
- First deploy to one's own domain: `skill:domain-and-dns`
- Before the first real customer record: `skill:backups`

## Stop and say so

- There is no way back and the release changes data: do not deploy. Take a tested backup first.
- You have no access to the live system: hand over exact steps and call the result "prepared", not "deployed".
- A secret is in the repository or the built files: stop, `skill:secrets-safety`.

## Report

*Version live:* commit and address. *Checked from outside:* what, with the result. *Way back:* the command and whether it was tried. *Not checked:* the rest.

## Done when

- [ ] The public address reports the version you meant to ship, from every copy
- [ ] The main path worked on the live address, not on staging
- [ ] The way back is written down and was tried once, or the report says it was not
- [ ] The build did not run beside the live site, or had a memory limit
- [ ] The user said yes before the live system changed
