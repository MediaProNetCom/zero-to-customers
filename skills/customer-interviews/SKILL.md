---
name: customer-interviews
description: "Use when someone wants to talk to customers or users: 'what should I ask', interview questions, finding people to interview, writing the invitation, reading notes or transcripts, or 'everybody says it is great but nobody buys'. Also before building when nobody outside the team has been asked, and when users leave without a reason."
---

# Customer interviews

People are kind, and they are poor at predicting themselves. So ask about **what they did last time**, never about what they would do. The talk is good when the user learns something unwelcome.

**Never play the customers yourself.** Made-up answers sound right and are worth nothing. You may play a difficult person so that the user can practise. Label it as practice and draw no finding from it.

## Steps

1. **Write what must be decided** and which answer would change the plan. If no answer would change it, skip the interviews and say so.
2. **Choose one narrow group.** Five to eight people from one group teach more than twenty mixed ones, because repeats become visible. Two groups are two rounds.
3. **Find them** in this order: people who asked, bought or left; places where they already talk about the problem; the contacts of each person you spoke to. Friends and family only for practice. For lost users, ask those who left in the last 30 days, as others no longer remember.
   Screen by behaviour ("When did you last do X?"), never by opinion ("Are you interested in X?"). Offer a small thank-you if needed, the same for everyone, not tied to the answers.
4. **Prepare the sheet** from [references/interview-sheet.md](references/interview-sheet.md). Seven questions are enough for 30 minutes. Write it for the user's case, not as a general template.
5. **The user holds the talks.** You draft invitations. Ask before you send any.
6. **Write notes within the hour**, then compare after every three talks. If the questions no longer bring news, move on with sharper ones.
7. **Stop** when two talks in a row bring nothing new, or after eight. If eight talks show eight different problems, the group is too wide: narrow it, do not add more people.

## Repair the questions

| Do not ask | Why | Ask |
|---|---|---|
| Would you use this? | A yes costs nothing | When did you last do this? What did you use? |
| How much would you pay? | A guess, or bargaining | What does it cost you today? What did you last buy for it? |
| Do you find it hard to ...? | Puts the answer in their mouth | Tell me about the last time |
| How often do you usually ...? | "Usually" is the ideal self | How often in the last two weeks? |
| Which features do you want? | They design, you collect a list | What did you try to do when you missed that? |
| What do you think of my idea? | Asks for politeness | What would stop you from using it? (at the end only) |

Watch also for: explaining the idea in the invitation, so that only fans come; two questions in one; and the user talking more than a third of the time.

## Read what they give, not what they say

- **Worth nothing:** "great idea", "I would definitely", "send me the link".
- **Worth something:** built their own workaround, searched for a solution, paid for a bad one, describes the last time with details, names what it cost.
- **Worth most:** gives something now, such as a second meeting, their real data, a colleague's name with an introduction, a deposit.

So end each talk with one small ask. A refusal is a result: write it down.

## Read the notes

1. Work person by person. For each: last event, workaround, cost, exact words, what they gave.
2. Then group by **problem**, and count **people, not mentions**. One angry person who says it six times is one.
3. For each finding, list who speaks against it. Search the notes for this on purpose, as you will otherwise find what the user hopes for.
4. Write "4 of 6 people", never "67 percent". These people were not picked at random.
5. Quote only what is in the notes. Do not smooth a quote or make one up "in the spirit of". Mark your reading as yours.
6. If the idea and the loudest problem do not match, say this first.

## Consent and data

- Before the talk, tell people who asks and why, what is noted or recorded, who sees it, how long it is kept, and that they can stop. A good public model: [GOV.UK on consent for research](https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research), checked 2026-12-31.
- Record only after a clear yes from everybody in the call. In some places a secret recording is a crime, and with two countries or states on the line the stricter rule is the safe one.
- Before notes or transcripts are given to an AI agent or another service: replace names, firms, phone numbers and emails with codes, and check that the person agreed to it. If the user pastes raw transcripts, remind them once.
- Set a deletion date. Do not put these people on a mailing list. They agreed to a talk, not to advertising.

## Output

```
Asked:        6 people, <group>, <dates>, how found
Decision:     what this was for
Found:        problem | how many of them | their words | who disagrees
They gave:    2 second meetings, 1 deposit, 3 nothing
Against us:   what speaks against the idea
Next:         one step, and what is still not known
```

Next step by result. Strong problem and people who gave something: offer it to exactly those people (`skill:pricing-model`). Strong but different problem: change the claim in `skill:idea-check`. Weak problem: stop, or another group.

## Done when

- [ ] The decision was written down before the first talk
- [ ] No question asks about the future before the last five minutes
- [ ] Findings count people, and each has a quote that is in the notes
- [ ] What speaks against the idea is in the report
- [ ] Names are separate from notes, with a date for deletion
- [ ] Nothing in the report comes from simulated people
