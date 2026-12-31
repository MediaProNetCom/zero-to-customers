---
name: product-plan
description: "Use when an idea should become a plan: 'plan my MVP', 'what do I build first', 'write a spec' or a roadmap, too many features for the time, a plan made of layers or weeks, scope that keeps growing, or 'when can I launch'. For whether anybody wants it use skill:idea-check, for tools skill:choose-stack."
---

# Product plan

The first version is **one person getting one result, from start to finish, including paying**, and not a small piece of every feature. Everything outside this path is done by hand, bought, or left for later. Plans fail less from missing features than from parts that only work together on the last day.

## Steps

1. **Get three facts**: who is the first customer (a real person if possible), what result do they get, how many hours a week exist until when. Without evidence that somebody wants it, say so once and point to `skill:idea-check`.
2. **Write the path** as 5 to 9 steps the customer takes, from the first contact to having the result and having paid. Start each with the customer: "She picks a date". Not "calendar module".
3. **Cut.** For every wish, ask in this order:
   1. Does the path break without it? No: *not now*.
   2. Can a person do it by hand for the first 10 customers? Then do that. Examples: approving, matching, sending invoices, changing an address.
   3. Is it a solved thing? Buy or use it: login, payment, email sending, calendar links.
   4. Only the rest is built.
4. **Put the thing most likely to fail first**: the outside service nobody tried, the import of messy real data, the calculation that must be right. Do not start with login. It is safe, known and proves nothing.
5. **Slice** the path (see below) and give each slice a check.
6. **Add what is always forgotten** (see the list).
7. **Write the plan file** in the shape below. Read it back to the user in five sentences and get a yes before building.

## Slices, not layers

Layers (database, then API, then pages) can be used by nobody until the last one is done. A slice goes through all layers and ends with something a person can do.

- Slice 1 is embarrassingly thin and **online**: one step of the path with fixed data, on the real host, through the real deploy. This finds host, domain and build trouble while it is cheap (`skill:deploy`).
- Each slice ends with a sentence that can be tried: "A stranger with a phone can book Tuesday 10:00, and the owner gets a mail".
- If it cannot be shown in five minutes, or touches more than one step of the path, split it.
- Payment comes before comfort. A slice that takes real money from one person tells more than three polished screens.

## Always forgotten

Go through these and mark each as *in*, *by hand* or *not now*. The mark is the point: silence turns into a surprise.

- The way back: cancel, refund, change a booking, delete an account, get the data out
- The empty first screen of a new customer, and of the owner
- What happens when the mail does not arrive, the card is declined, two people take the last item
- How the owner sees and corrects data without opening the database (`skill:admin-area`)
- Terms, privacy text, address and contact page (`skill:privacy-and-legal`)
- A backup that was restored once, and a way to hear about errors
- One number that shows whether anybody reaches the end of the path

## Waiting for others

Start on day one whatever has a waiting time you do not control: approval by the payment provider, the review of an app store or of an API, a licence, insurance, a business account, a domain that sends mail and has no history yet, texts and photos from other people. Look up the current time on the provider's page. Put each on the plan with *asked on* and *answer*.

## Expensive to change later

Think longer about these, and quickly about all the rest: what a customer owns and who else may see it (`skill:data-model`), public addresses of pages (`skill:site-map`), what is charged for (`skill:pricing-model`), country and language, where personal data is stored. Colours, wording and page layout can wait.

## Time

- Do not turn the plan into calendar weeks unless the user asks. If they do: compare with a slice that is already finished. Before the first one is done there is no basis, so say that.
- Work by an AI agent is quick. Decisions, reviews by the user, waiting for others and real use are not. Count those.
- Fixed date: the date stays, the scope moves. Mark now which slice falls out first.

## When the scope grows

New wishes go to *not now* with a trigger: "map: when 3 people ask where the tool is". If one must go in, one of the same size goes out, and the user chooses which. Launch is when the launch line is true, not when the list is empty.

## Output: `PLAN.md`

```
# <Product>
For:          <first customer> who wants <result>
Launch line:  <one checkable sentence, for example: 3 strangers booked and paid without our help>
Path:         1 ... 7
Riskiest:     <what may not work, and the slice that proves it>

## Slices
1. <what a person can do afterwards>
   Check: <how to try it, also one case that must fail>
2. ...

By hand at first: <task, by whom, until how many customers>
Waiting for:      <what, asked on, answer>
Not now:          <wish: the trigger that brings it back>
Open questions:   <question, who answers, which slice needs it>
```

Keep it on one screen or two. Write no user stories, personas or role tables that nobody will read. Slices after the third may stay one line each, because they will change.

Each check needs a case that must **fail**: a booked slot cannot be booked twice, a stranger cannot open another person's order. Without it, "works" means it worked once.

## Done when

- [ ] The path runs from first contact to result and payment, in 9 steps at most
- [ ] The first slice is online and thin, and the riskiest part is in the first three
- [ ] Every slice has a check that a person can do, with one case that must fail
- [ ] Every wish of the user is somewhere: in a slice, by hand, or not now with a trigger
- [ ] The launch line can be answered with yes or no
- [ ] The user has agreed to what is left out
