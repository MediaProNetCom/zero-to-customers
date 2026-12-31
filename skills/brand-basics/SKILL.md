---
name: brand-basics
description: "Use when a project needs a name, a slogan, a logo or a tone of voice, when someone asks 'is this name free', 'what should I call it', 'make me a logo', 'our texts all sound different', or before the first page is designed and nobody has written down what the business says about itself."
---

# Brand basics

A new business needs four things from its brand: a name it can keep, one sentence that says what it does, a way of writing, and a mark that stays readable when tiny. That is an afternoon of work. Everything after that is spent better on customers.

## Steps

1. **Look at what exists.** Site texts, emails, a logo file, a registered domain. A name that customers already use is changed only for a hard reason: a legal conflict, or people cannot find or spell it.
2. **Write the one sentence first**, the name second: *[who] can [do what] without [the pain they have today].* Use the words customers use. If the sentence does not work, no name will save it. If you cannot fill in the pain, go to `skill:customer-interviews`.
3. **Name:** make many, kill fast. Run each candidate through the gates below in this order and stop at the first failure. Bring at most three survivors, and recommend one.
4. **Voice:** collect five real strings from the product and rewrite them (table below). Adjectives such as "friendly but professional" describe every brand and guide nobody.
5. **Mark:** start with the name set in one good typeface, plus a one or two letter icon. Test the icon at 16 pixels, and both in one colour. A drawn symbol can come later.
6. **Write `brand.md`** in the project, in the shape below, so the next person or agent does not start again.

## The gates for a name

| Gate | How | Kill it when |
|---|---|---|
| Phone | Say it once to somebody, they type it | They spell it wrong, or ask "with a K?" |
| Search | Search the exact name, then name plus field | A known business in the same or a near field has it, or a common word buries it |
| Trademark | [WIPO Global Brand Database](https://www.wipo.int/en/web/global-brand-database/index) and the register of each country you sell in | A same or similar sounding mark covers similar goods or services |
| Other languages | Look it up in the languages of your first markets | It is rude, or means the opposite |
| Domain | Lookup below | Nothing usable is left |
| Accounts | Open the profile address on the two networks you will really use | Somebody active in the same field sits there |

The domain comes late on purpose. A free domain says nothing about the right to use the name, and people fall in love with a name the moment they see that the domain is free.

**Never say "this domain is free" from memory.** Ask the registry:

```
curl -sL -o /dev/null -w '%{http_code} %{url_effective}\n' https://rdap.org/domain/example.com
```

- `200`: registered.
- `404` and the final address is **not** rdap.org: the registry has no such domain. Probably free.
- `404` and the address is still rdap.org: no registry was asked, some endings do not offer this lookup. The answer is "unknown".

"Probably free" can still be reserved or sold at a premium price. Only the registrar's checkout shows it. Look at the renewal price too, not only the first year.

**A trademark search by an agent can find a conflict. It cannot rule one out.** Similar sound, look and meaning count, and unregistered names can have rights too. Say this. With a close hit: stop, hold back domains, print and ads, and send the user to a trademark lawyer.

## Voice

Rewrite these five, taken from the real product. They cover the range from selling to bad news:

1. The first line of the home page
2. The main button
3. The message when a payment fails
4. The empty screen of a new user
5. The email about a refund or a delay

Then write down six to ten pairs that came out of it, for example:

| We write | We do not write | Because |
|---|---|---|
| Your card was refused. Nothing was charged. | Oops! Something went wrong | They worry about money, so answer that first |
| Ready in two days | Lightning-fast delivery | A number can be checked |

Two rules that hold for every brand: no humour where the reader lost money, time or data, and one word per thing (not "project", "workspace" and "board" for the same object).

## The shape of brand.md

```
Name: written exactly so, with capitals. How it is said.
One sentence:
For: / Not for:
We write / We do not write: the pairs
Words we use: one per thing
Mark: file paths, smallest size, what never to do
Checked on <date>: domain, registers and countries searched, what was not checked
```

Colours, type and layout belong in `skill:design-direction`. Do not fix them here: a colour chosen without a page to put it on is chosen twice.

## Watch for

- Names that describe one feature or one city. Ask what happens if the business grows beyond it. A made-up word is easier to protect, a describing word is easier to understand. Say which one you trade away.
- Picture generators for logos: small text breaks, the result is no clean vector file, and it may resemble an existing mark. Fine as a sketch.
- A typeface licence may cover websites but not logos or apps. Read the licence of the exact font.
- Invented proof. "Trusted by thousands" is not a slogan if it is not true.

## Done when

- [ ] One name is recommended, and each gate shows what was looked up and when
- [ ] Nothing was called free, safe or available without a lookup, and gaps are named
- [ ] The five strings are rewritten and the pairs come from them
- [ ] The icon was looked at in 16 pixels and in one colour
- [ ] `brand.md` exists. Nothing was bought or registered without a yes
