# Know before your customers do

## What it does

Watches the few things that hurt when they break, and tells you with a clear message what to do. It also notices when something that should happen does not happen, such as a nightly backup.

## When to use it

- You have paying customers, or soon will.
- Customers told you about a fault first.
- You get so many warnings that you ignore them.
- A nightly job stopped, and nobody noticed.

## How to ask

> Set up simple monitoring for my shop. Wake me only when customers cannot pay.

> How would we notice if the backup stopped running?

## What you get

A short table: what is watched, who gets the message, what to do then, and when it was last tested. And a line on what is not watched.

## Check it yourself

1. Ask for a test alarm. Does it reach your phone?
2. For each job that runs by itself, ask: "If it does not start tonight, who hears of it?"
3. Look at the last ten alarms. If you did nothing after most of them, there are too many.
4. The watching tool must not run on the same server as your site. If the server is down, it cannot call you.
