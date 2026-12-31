# Security review

## What it does

Your AI agent reads your project the way an attacker would, looks for real ways in, proves them on a test copy and repairs the worst first.

## When to use it

- Before you launch something with logins, payments or customer data.
- After larger changes to such parts.
- A scanner shows a long red list and you do not know what matters.

## How to ask

> Review my project for security. Start with what could hurt my customers most.

> This tool reports 31 problems. Which of them are real for us?

## What you get

First the answer to one question: can a stranger do serious harm today? Then a list, worst first. Each point says where it is, what an attacker would do, the proof and the repair. At the end you read what was **not** checked.

You get no score. A site with 95 points and one open door is open.

## Check it yourself

1. Ask for the proof of the worst finding: "Show me the request and the answer." If there is none, it is a guess.
2. After the repair ask for the same request again. It must be refused now.
3. Open your site without logging in, choose "View page source" and search for `password`, `secret` and the email address of a customer. None of them should be there.

Use this only on your own project. If you handle health data or large sums, pay a specialist as well.
