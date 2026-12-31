---
name: data-model
description: "Use when deciding what a database must hold: 'design my database', tables, columns, relations, schema review, adding teams or roles, orders and prices, bookings and time zones, soft delete, or when data is duplicated, old orders change by themselves, or totals do not add up. For changing a live database use skill:database-changes."
---

# Data model

Code can be replaced next week. Wrong data stays. So give the time to the few choices that are painful to undo: **who owns a row, what must be unique, what must never change afterwards, and what deleting means.** Let the database enforce them, because import scripts, admin tools and two clicks at once all bypass the checks in the code.

## Steps

1. **Write 5 to 10 sentences** in the user's words: "A customer books a room for a time". Nouns become tables, "for a" becomes relations. Ask for each: can there be two? Can it change? Can it be cancelled?
2. **Write the questions the screens ask**: "all open orders of this account, newest first". They decide the indexes and uncover missing columns.
3. **Go through the six hard decisions** below.
4. **Write the schema** with constraints. Match the naming of an existing project before any rule here.
5. **Try to break it with awkward cases** (last section), as real rows.
6. **Show the user the decisions, not the SQL**, as five sentences they can say yes or no to: "If a customer deletes the account, invoices stay, without the name". Build after the yes.

No table for something nobody asked for. A column "for later" is easier to add later than to explain. The exception is ownership.

## The six hard decisions

### 1. Who owns the data

- For anything sold to firms: an **account** owns the data, people are **members** of it. Tie rows to a user only if it is certain that nobody will ever share. A table `accounts` with one member costs an hour today. Adding it later touches every query.
- Put `account_id` on **every** table that holds customer data, also on children where it could be looked up. Every query can then filter by it, and a mixed-up relation can be refused by the database (example below). See `skill:access-rights`.
- Keep the login (email, password) apart from the person in the business (customer, patient, employee). Many of those never log in, and one person can be in two accounts.

### 2. What must be unique

- Every "one per" in the sentences is a unique constraint. "Check first, then insert" lets two requests at once through.
- Emails: `Anna@` and `anna@` are one person to people and two to the database. Make the unique index on the lowercase form.
- **Empty values:** in PostgreSQL and in most others, two NULLs do not count as equal, so a unique rule over a nullable column does not hold. PostgreSQL has `NULLS NOT DISTINCT`: [constraints](https://www.postgresql.org/docs/current/ddl-constraints.html). Some other databases behave differently, so read their page.
- Every row that comes from outside (payment event, import, order from a marketplace) stores the outside id with a unique rule over source and id. The same event *will* come twice.
- Ids in public addresses should not be countable: `/orders/1042` tells rivals the number of orders. This does not replace the check of rights.

### 3. What must not change afterwards

An order is a photo, not a window. **Copy** into the order line what was true then: title, price, currency, tax rate and amount, address. Keep the link to the product as well, for statistics. If the line only points at the product, tomorrow's price change rewrites last year's invoice.

Issued invoices and payments are never edited or deleted. A correction is a new row (refund, credit note). Then the balance is a sum that can always be checked, instead of a number that somebody overwrote.

### 4. Money, time, amounts

- **Money:** whole minor units (integer) or exact decimal, never float, always with the currency next to it. Do not assume "times 100": yen has no minor unit, and payment providers make their own exceptions. Compare the provider's list, such as [Stripe's](https://docs.stripe.com/currencies). Decide where rounding happens, per line or on the total, and do it in one place.
- **Something that happened:** a moment with time zone (`timestamptz` in PostgreSQL), in UTC.
- **Something that will happen at a place** (appointment, opening time): local date and time **plus the zone name**, such as `Europe/Paris`. "+01:00" is not a zone. Clock rules change, and the customer means ten o'clock on the wall. A UTC copy for sorting is fine if it is calculated again.
- **Something that is only a day** (birthday, invoice date): a date, not midnight, or it slips by a day in another zone.
- Amounts carry the unit in the name: `weight_g`, `duration_min`.

### 5. State

- One `status` with a fixed list of values instead of `is_paid`, `is_sent`, `is_cancelled`, which allow nonsense such as paid, unpaid and cancelled together. Write down which change is allowed from where.
- Two independent questions are two columns: an order can be *paid* and *not yet sent*.
- Add the time of important changes (`paid_at`). If anyone will ever ask "who changed this?", add a table of events from day one. It cannot be filled in later.

### 6. What deleting means

Decide for each table, in a small list: **remove, keep, or make anonymous.**

- Never cascade from a user or a product into orders, payments or invoices. Many countries require keeping these for years, and personal data must go when there is no reason to keep it: ask the accountant for the period, see `skill:privacy-and-legal`.
- A `deleted_at` column has a price: every query must remember it, and unique rules still count the dead rows, so nobody can sign up again with that email. Use it only where undo is really needed, with a unique index over living rows only.
- Copies count too: files, search index, mailing list, logs, backups.

## Example (PostgreSQL)

```sql
create table accounts (id uuid primary key default gen_random_uuid(), name text not null);

create table customers (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts,
  email text not null,
  deleted_at timestamptz,
  unique (account_id, id)                    -- lets orders point at both
);
create unique index customers_email_living
  on customers (account_id, lower(email)) where deleted_at is null;

create table orders (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts,
  customer_id uuid not null,
  status text not null check (status in ('open','paid','cancelled')),
  currency char(3) not null,
  total_minor bigint not null check (total_minor >= 0),
  source text not null,
  external_id text not null,
  created_at timestamptz not null default now(),
  foreign key (account_id, customer_id) references customers (account_id, id),
  unique (account_id, source, external_id)
);
create index orders_by_customer on orders (account_id, customer_id, created_at desc);
```

The double foreign key makes it impossible to attach a customer of another account. PostgreSQL does **not** index the referencing side of a foreign key by itself, so deletes and lists get slow without the last line. A `check` also lets NULL pass: add `not null`.

## Flexible columns

JSON is right for data you only store and show (the raw event of a provider, settings of a form). It is wrong for anything you filter, add up or must keep correct. A text column with a comma-separated list is always a missing table. "Users define their own fields" is a real case for JSON, with a list of the allowed fields next to it.

Stored totals and counters (`order_count`) drift. Calculate them until it is measurably slow. Then store them together with a job that compares and reports differences.

## Awkward cases

Insert these as real rows. The database must refuse the bad ones by itself:

1. The same payment event twice
2. An order of account A with a customer of account B (**must be refused**)
3. Signing up again after deletion, with other capital letters in the email
4. The product is renamed and its price raised: does last month's order still show the old values?
5. Two bookings for the last place at the same moment, from two connections (**one must be refused**)
6. An appointment across the change of the clocks
7. A partial refund, then a second one that would exceed the total
8. A person who belongs to two accounts, then leaves one: who owns what they made?

## Done when

- [ ] Every table of customer data names its owner
- [ ] Every "one per" and "must exist" is a constraint, not only code
- [ ] Orders and invoices still show the old values after a product changed
- [ ] Money has a currency and no float, future appointments have a zone name
- [ ] There is a list: on deletion, removed, kept or made anonymous, per table
- [ ] The awkward cases that apply were run, and the bad rows were refused
- [ ] The user agreed to the decisions in plain sentences
