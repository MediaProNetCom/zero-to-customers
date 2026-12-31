---
name: onboarding
description: "Use when people sign up but do not come back, do not finish setup or never use the main function, or someone asks for a welcome flow, product tour, checklist, empty states, welcome or reminder emails, an activation rate, or says 'signups but nobody stays', 'trial users do not convert' or 'they do not get it'."
---

# Onboarding

People did not sign up to learn your product. They want one result. Onboarding is the shortest honest way to that **first real result**, and most improvements **remove or postpone** a step. The usual reflex, a tour with eight arrows on top of an unchanged product, explains the obstacle and leaves it there.

## Steps

### 1. Name the first result

One sentence: *A new user has got something when they have ____.* It must be the thing they came for, seen by them: an invoice sent, a week planned, a first answer from a visitor. "Completed the profile", "finished the tour" and "logged in twice" are your goals, not theirs.

For a shop or a service without login it is the first order that arrives and is right, or the first appointment that took place.

**Do not copy "7 friends in 10 days" from a famous company.** To find your own sign: take people who stayed and people who left, and compare what each did in the first days. Count only what happened **before** the staying, or you prove that people who stay longer do more. With fewer than about 50 people in each group, read their stories one by one instead of calculating. Even a strong link is a guess about the cause until a change proves it.

### 2. Find where they stop

First remove what is not a person: bots, your team, test accounts. A wave of signups with random names that never confirm the address is spam (`skill:spam-and-abuse`), not an onboarding problem.

Write the real steps with counts for **one group by signup week**:

```
signed up 200 -> email confirmed 131 -> first project 74 -> first result 31 -> came back in week 2: 19
```

The biggest loss is where you work. Two frequent and overlooked ones:

- **The confirmation mail.** A big loss there is often delivery, not interest: `skill:email-delivery`. Ask yourself also if the confirmation must come before the first result, or only before something is sent or paid.
- **The wrong people signed up**, after a promise the product does not keep. Compare by source. Then the page is the work: `skill:landing-page`.

No counts yet? Do not wait for them. Sign up yourself as a new user with an empty account on a phone, note each screen and each decision, and watch three real people do it without helping. Then add the events (`skill:analytics`).

### 3. Shorten the way

Go through every step before the first result, in this order:

1. **Remove it.** Is the answer used anywhere? Search the code. Fields for "later marketing" go.
2. **Postpone it** until it is needed: invite the team after there is something to show, payment data when they pay, permissions at the moment of use with the reason.
3. **Do it for them:** good defaults, import, a guess they can correct.
4. **Show it first:** a result before the signup, where possible. Then the signup means "save this".
5. **Explain it**, only when 1 to 4 fail. One sentence at the place, at the moment.

**The empty state is the real first page.** It needs one sentence on what will be here, one button, and an example. Example data must be marked as an example, be easy to delete, and never count in the user's numbers, exports or invoices.

A checklist helps when three to five steps are truly needed. The first one may already be done if it is (account created). It may be closed for good. No tick for things that only help you.

If two kinds of users need two ways, ask **one** question, and change the way after it. A question that changes nothing is a form.

### 4. Never lose them on the way

- Leaving in the middle and coming back on another device continues at the same place.
- An error keeps the input and says what to do now.
- If something takes time (import, approval), say how long, and write when it is ready. This mail is the reason to come back.
- An invited colleague lands in the shared project, not in an empty account of their own.

### 5. Messages follow what people did, not the calendar

"Day 1, day 2, day 3" tells people to do what they did an hour ago. Each message has a condition, an end and one action:

| Send when | Stop when | It says |
|---|---|---|
| Signed up, no first result after a day | First result, or 2 messages | The one next step, with a link right into it, signed in |
| First result reached | Sent once | What it means, the next useful thing |
| Stopped at the same error twice | Solved | How to solve it, from a person who answers |
| Trial ends in some days | Paid or cancelled | Date, sum, what happens to the data |

Test the condition again at the moment of sending, not when the message is planned. A link that signs a person in works once and for a short time (`skill:login-and-accounts`).

A message that sells is marketing, also when it is called "onboarding": consent and unsubscribe rules apply (`skill:privacy-and-legal`). From the first weeks, a personal mail that asks "What did you want to do today?" teaches more than any sequence, as long as someone reads the answers.

### 6. See if it worked

One main number: **the share of new people who reach the first result within a fixed time**, for example 7 days, by signup week. Judge a week only when all its people have had the 7 days; otherwise the newest week always looks worse. Add a slower number that must rise too: the share active in week 4 or paying. If the first rises and the second does not, you made the step easier to click, not the product more useful.

Change one thing per round. Enough signups for a test: `skill:ab-testing`. Else compare groups by week and call it a hint.

If people reach the first result and still do not return, a better start cannot help. Then the product does not solve a problem they have often: `skill:customer-interviews`.

## Report

*First result in one sentence. Steps with counts and the biggest loss. The likely cause and how you know it. One change, what it removes. The number to look at and the date.*

## Done when

- [ ] The first result is something the user wants, and it can be counted
- [ ] The way was walked with a fresh, empty account on a phone, and the losses are counted or marked as unknown
- [ ] At least one step was removed or postponed before anything was added
- [ ] Every message has a condition, an end and was tested with a person who had already done the step
- [ ] Example data cannot be mistaken for real data
- [ ] A number by signup week shows whether it helped, with a date to look
