---
name: api-design
description: "Use when programs will talk to your service: 'design an API', 'add an endpoint', 'our customers want an API', webhooks, API keys, pagination, error format, versioning, rate limits, 'the client got it twice', 'can we rename this field', or when a mobile app or partner depends on your answers."
---

# API design

A screen can be changed on Monday. An API that others built on cannot, because their code runs without them looking. Design for the second call that arrives twice, the client that is three years old, and the list with a million rows. Those are the parts that are missing in most first drafts.

## Steps

1. **Who calls it?** It decides how careful you must be:
   - *Only your own website, released together:* keep it simple, change it freely. No versions, no keys. Access rights still count in full.
   - *Your mobile app:* old versions stay on phones for years. Never break, and have a way to say "please update".
   - *Strangers:* everything below.
   Do not build a public API because it might be useful. An export or one webhook often does it.
2. **Read the existing API first** and copy its style, even if you would do it differently. One odd style everywhere is better than two.
3. **Write three real calls with full requests and answers** for the main task before any code. Let somebody who will use it read them. Then write the specification (OpenAPI), and generate the documentation from it.
4. **Go through the decisions** below. Each needs an answer for public use.
5. **Build, then attack it:** the same request twice, twice at once, an id of another customer, an unknown field, an empty body, 10,000 entries.
6. **Run the examples of the documentation in the tests.** Examples that are not run go stale.

## Decisions

**Errors: one shape everywhere,** also for the 404 and 500 that the framework makes by itself. The standard is [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html), `application/problem+json`. Unknown extra members are allowed, so add the ones programs need:

```json
{
  "type": "https://example.com/errors/invalid-fields",
  "title": "Some fields are not valid",
  "status": 422,
  "code": "invalid_fields",
  "errors": [{ "field": "due_date", "code": "in_the_past", "message": "due_date must be today or later" }],
  "request_id": "req_8f2k"
}
```

Programs decide by `code`, so it never changes. Texts may. No stack trace and no database text. All wrong fields at once, not one per try.

**Repeats:** a client that gets no answer will ask again. For everything that creates or pays, accept an `Idempotency-Key`. Store it per customer **together with the change in one transaction**, with a fingerprint of the request and the answer. Same key and same request: the stored answer. Same key, other content: refuse with 422. First one still running: 409. Say how long keys are kept. The header is still a [draft at the IETF](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/) (version 09, checked 2026-12-31), so document your own behaviour. A unique rule in the database catches two at the same moment. "Look first, then insert" does not.

**Lists:** never without a limit, also in version one, since adding it later breaks clients. Use a cursor on a stable order with a unique last part (`created_at, id`). With page numbers, entries get lost or doubled when new ones arrive. Answer with an object, `{"data": [...], "next_cursor": "..."}`, not a bare array, so that you can add things. An upper limit that is told, not a silent cut.

**Values:**

| Thing | Send | Because |
|---|---|---|
| Money | Whole number in the smallest unit plus currency | Decimals get rounded. Not all currencies have two places |
| Ids | Text | Large numbers lose their last digits in JavaScript. Counting numbers show how many customers you have |
| Moments | `2026-05-03T09:30:00Z` | Without a zone it is a guess. A pure date stays a date |
| Fixed sets of words | Text, documented as "more may come" | A new value breaks clients that did not expect one |
| Partial change | Missing means leave as is, `null` means empty it | If both are the same, data gets deleted by accident |

**Input:** take only the listed fields. If the body goes straight into the database, somebody will send `"role": "admin"` or `"account_id"`. Refuse unknown fields with a clear error: a mistyped name that is silently ignored costs the other side hours.

**Access:** check for **each object** that it belongs to the caller, also for ids inside the body and in filters. Somebody else's object answers 404, the same as one that does not exist. More: `skill:access-rights`.

**Keys:** shown once, stored as a hash, with a readable beginning (`myapp_live_`) so that leaked ones can be found, a name, the last use, and two active at a time so that they can be changed without a pause. Test and live are separate. Only in a header, since addresses end up in logs.

**Limits:** per key, 429 with `Retry-After`, written in the documentation with numbers. Work that takes longer than a few seconds: answer 202 with an address to ask for the state.

**Many at once:** all or nothing is easiest to understand. If parts may fail, give one result per entry in the same order, and never just "200 OK".

## Changing it later

Safe: a new optional input, a new output field, a new endpoint. **Breaking:** renaming, removing, a new required input, a stricter check, another default, another order, null where there was none, a changed error `code`.

To rename: add the new one, fill both, record per key who still uses the old one, write to exactly those, set a date, and only then remove. For the announcement in the answer there are the headers `Deprecation` ([RFC 9745](https://www.rfc-editor.org/rfc/rfc9745)) and `Sunset` ([RFC 8594](https://www.rfc-editor.org/rfc/rfc8594)). Nobody reads headers, so mail counts more. A new version of the whole API is the last way out: you will run both for years.

## Webhooks

- **At least once, in any order.** Say this in the documentation. Each event has an id, so the receiver can ignore the second one, and a time.
- Write the event in the same transaction as the change and send it from there. If you send directly in the request, events get lost when the server stops at that moment.
- Try again with growing waits over a day or more. Then mark it as failed, tell the owner, and offer a list and a "send again".
- Sign the **raw** body together with a time, and give a tested example of how to check it. The most common fault at the receiver: the body was parsed and written again before the check.
- The target address comes from a stranger. Refuse internal addresses, check again after the name was looked up, follow no redirects, use a short timeout (`skill:security-review`).

## Done when

- [ ] The three example calls work as printed, and a test runs them
- [ ] The same creating request twice, and twice at once, makes one entry
- [ ] An id of another customer gives 404 on every route, also inside a body
- [ ] Every list has a limit and a stable order. Every error has the one shape
- [ ] The documentation says what may change without notice, and what will not
