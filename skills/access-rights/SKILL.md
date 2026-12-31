---
name: access-rights
description: "Use when an app has users, teams, roles or customers who must not see each other's data, when adding an admin role, invitations, sharing or an API, before launch, or when 'a customer saw somebody else's order', 'changing the id in the address shows other data' or row level security does not work."
---

# Access rights

Login says who somebody is. Rights say what they may touch, and they have to be asked at the data, on every way to it. A hidden button, a protected page or an id that nobody can guess is not a right.

If somebody **already saw other people's data**: go to "It happened" first.

## Steps

1. **Write the matrix** from the code and the user's words, one line per kind of thing:

   | Thing | Belongs to | Stranger | Member | Team admin | Your staff |
   |---|---|---|---|---|---|
   | Invoice | team | no | read | read, create | read, logged |

   Empty cells are questions for the user. "Belongs to" must have one answer, or no rule can be written. No role "can everything" without saying in which team.
2. **List every way to each thing.** One thing is reachable by more ways than its page: see the next table.
3. **Put the rule into the loading of the data**, in one place that all ways use.
4. **Write the two customer test** and run it over all routes.
5. **Make forgetting impossible**: a new route without a rule fails the tests.

## The ways that are forgotten

| Way | Typical hole |
|---|---|
| API and server functions behind a page | The page checks, the function does not. In frameworks with server functions each one is a public address: [React says so](https://react.dev/reference/rsc/use-server) (checked 2026-12-31) |
| Child under a parent | `/projects/7/invoices/99`: membership in project 7 is checked, invoice 99 belongs to project 8 |
| Lists, search, counts, suggestions, export | The detail page is safe, the list or the CSV shows all teams |
| Ids in the body | `{"team_id": 8}` or `{"user_id": 5}` when creating or **moving** something. Take the owner from the session |
| Fields | A member may edit the profile and sends `role` or `plan` along |
| Many at once | "Delete selected" checks the first id |
| Files and links | The document is protected, its file is open by address: `skill:file-uploads` |
| Live updates | Anybody may subscribe to the channel `team-8` |
| Mails and jobs | A job runs without a user, so without rules. It sends the report of team 8 to a member who left |
| Cache | The answer for one user is stored under a key without the user or team |
| Old versions | `/api/v1` is still there |

## How to write the rule

Load only what the person may have. Do not load first and check after:

```sql
SELECT * FROM invoices
WHERE id = $1 AND project_id = $2
  AND project_id IN (SELECT project_id FROM members WHERE user_id = $3);
```

- Nothing found gives the **same** "not found" for "does not exist" and "not yours". Otherwise the answer tells which ids exist. Use "forbidden" only for things the person may know about.
- Refuse by default. A role or a state that the code does not know gets nothing.
- Ask for the right ("may refund"), not for the role ("is admin"), at the place of use. Roles change, and one table of rights is easier to read than 60 conditions.
- A check in the middleware by address is a second fence, not the rule. Spelling of the path, new routes and server functions walk around it.
- Ids that cannot be guessed are good against counting. They leak in mails, logs and screenshots, so they never replace a check.

## Rules inside the database

Row level security is a strong second fence, and it often stands there switched off without anybody noticing. For Postgres ([docs](https://www.postgresql.org/docs/current/ddl-rowsecurity.html), checked 2026-12-31):

- The **owner** of a table and superusers skip the rules. Many apps connect as the owner. Use an own role for the app, or `FORCE ROW LEVEL SECURITY`.
- Hosted platforms have a service key that skips all rules. It belongs in no browser and in as few places as possible.
- A view runs with the rights of its owner unless it is made with `security_invoker` (Postgres 15 and newer).
- With a connection pool the "current user" setting of the last request can stay. Set it with `SET LOCAL` inside the transaction.
- New tables have no rules. A test compares the list of tables with the list of rules.
- A rule for reading does not limit what is written. Look at `WITH CHECK`, or a user can move rows into another team.

Prove it: connect with the app's own role, set user A, count the rows of user B. Must be 0.

## People come and go

- **Removed member:** sessions, personal API keys, open invitations and subscriptions to live updates end too. Rights stored inside a token stay until it runs out: read them from the database for anything important.
- **Invitation:** bound to the invited address, one use, some days valid. The role is read from the stored invitation and not from the link. Nobody can invite to a higher role than their own.
- **Last owner** cannot leave or be demoted, or the team has nobody.
- **Your staff** "log in as customer": only with a reason, visible to them on the screen, written to a log, without payment and password changes. See `skill:admin-area`.

## The two customer test

Two teams with one of everything, and four callers: nobody, member of A, admin of A, removed member of A. Call **every** route with ids of B, all methods. Expected: nothing from B in any answer and nothing changed in B's rows. Compare the database before and after, since a request may answer "error" and have changed something.

Take the routes from the code or the framework's route list, not from memory. A route that is in neither the test nor a short list "public on purpose" fails the build. That list is what the user should read once.

## It happened

1. Close the way, if needed by switching the function off. Ask first if it takes the site down.
2. **Keep the logs**, before cleaning and before old ones are deleted.
3. Find out who could see what, since when, and who did. Look for one user with many ids in a row.
4. Tell the user today: this may have to be reported within days (`skill:privacy-and-legal`), and it goes on with `skill:incident`.
5. Only then look for the same hole elsewhere.

Never open real customers' data to "prove" the hole. Two test accounts prove the same.

## Report

The matrix, then a list of ways: route, rule found at (file and line), result of the test. Holes first, each with who could see what. Then the list of routes that are public on purpose.

## Done when

- [ ] The matrix has no empty cell and the user agreed to it
- [ ] The two customer test covers all routes and runs with every change
- [ ] A new route without a rule makes the tests fail (tried once)
- [ ] A removed member is out at the next request
- [ ] If database rules are used: proved with the app's own role
