---
name: phone-first
description: "Use when a page must work on a phone: 'bad on mobile', 'squeezed', 'the page moves sideways', 'the keyboard covers the button', 'it zooms when I tap', a table or menu that does not fit, a form people give up on their phone, or before calling any new page finished."
---

# Phone first

A desktop browser made narrow shows you the layout. It does not show the keyboard, the thumb, the bars of the browser or the app the link was opened in, and that is where phone pages break. Decide what the small screen is for, then test the things a narrow window hides.

## Steps

1. **Ask what people do here on a phone.** Look at real visitor data if there is any: which phones, which widths, where they leave. It is often one task: call, find, pay, check a status.
2. **Order the content as one column**, most needed first. If you cannot order it, the page has too many jobs.
3. **Build or repair at 360 pixels, then check 320 and about 430.** 320 is also what a desktop user gets who zooms to 400 percent.
4. **Run the overflow finder** below on every page type.
5. **Go through the hidden list** below. Each line is a real failure that a narrow desktop window does not show.
6. **Use a real phone** for the one path that earns money, from the link in a message to the final step. No phone at hand: say so in the report.

**Repairing the phone view of a finished site:** first note that the wide view must stay as it is. Add rules inside one small-screen breakpoint, and compare screenshots of the wide view before and after.

## Find what is too wide

Paste in the browser console at 320 and 360 pixels:

```js
const w = document.documentElement.clientWidth
;[...document.querySelectorAll('body *')].filter((e) => {
  const r = e.getBoundingClientRect()
  return r.width && (r.right > w + 1 || r.left < -1)
}).slice(0, 15).map((e) => [e.tagName, e.id, String(e.className).slice(0, 60), Math.round(e.getBoundingClientRect().right - w)])
```

Read the list from the inside out: the culprit is mostly the deepest element. Things in a box that scrolls on purpose are fine.

| Cause | Repair |
|---|---|
| A child in a flex or grid row does not shrink, because its smallest width is its content | `min-width: 0` on the child. In grid, `minmax(0, 1fr)` instead of `1fr` |
| Long address, email or code | `overflow-wrap: anywhere` |
| `100vw` where a scrollbar takes space | `100%` |
| Picture, video or embed with a fixed width | `max-width: 100%` and an aspect ratio |

Do not put `overflow-x: hidden` on the page as the repair. The cut-off part is still missing for the visitor, and on a wrapper it makes `position: sticky` inside stop working.

## What a narrow window hides

| Trap | What happens | Do |
|---|---|---|
| Input text under 16 pixels | Safari on iPhones zooms in on tap and stays there | 16 pixels or more in inputs. Never block zoom, some people need it |
| Keyboard | Covers a button fixed to the bottom. `100dvh` does not react to it by default | Let the button follow the last field in the page flow. If it must stick, test it with the keyboard open |
| `100vh` | Taller than what is visible while the browser bars show, so the lower edge is cut | `100svh` for a first screen that must fit. `dvh` moves while scrolling, keep it for full-screen apps |
| Hover | Menus, tooltips and row buttons that only appear on hover do not exist | Show them, or open on tap. Use `@media (hover: hover)` for the extra |
| Fixed bars | Header, cookie notice, chat bubble and bottom bar add up | Count them together at 640 pixels height. More than a quarter: remove one, because the open keyboard takes a large part of the rest. The chat bubble must not cover the pay button |
| Edge of the screen | Bottom buttons sit under the home line | `viewport-fit=cover` together with `env(safe-area-inset-bottom)`. One without the other does nothing |
| Back button | Closes the page instead of the open menu or filter, and the filter is lost | Filters belong in the address. A full-screen layer gets its own history step |
| Browser inside another app | Links from social apps and chats open there. Sign-in with another account, downloads and payment windows can fail | Try the main path from such a link. [Google forbids its sign-in in embedded browsers](https://developers.google.com/identity/protocols/oauth2/policies) (checked 2026-12-31), so offer another way in |

Units and the keyboard: [web.dev on viewport units](https://web.dev/blog/viewport-units). What `interactive-widget` changes, and where: [MDN, viewport](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport). Both checked 2026-12-31.

## Forms

Every field you remove helps more than every field you polish. For the rest:

- `type="tel"` for phone numbers. `inputmode="numeric"` with a text field for codes, card numbers and postcodes made of digits. `type="number"` drops leading zeros and accepts `e`. Use `inputmode="decimal"` for money, and accept comma and point.
- Do not force digits on postcodes if you sell in countries that use letters.
- `autocomplete` with the exact names (`email`, `tel`, `postal-code`, `one-time-code`), `new-password` on signup and `current-password` on login. Wrong ones break password managers.
- `capture` on a photo upload opens the camera and can take away the choice from the gallery. Leave it out unless only a new photo makes sense.
- After an error, scroll to the first wrong field, and keep everything that was typed.

## Tables

Decide by what the reader does, not by the number of columns:

- **Acts on one row** (orders, users): each row becomes a block with two or three facts and one action. The rest is behind the tap.
- **Compares numbers** (prices, months): keep it a table, let its own box scroll sideways, fix the first column and cut the last visible column in half, so that people see there is more.
- **Looks up one value:** a search field or a select above beats both.

Never shrink the text to make nine columns fit.

## Touch size

44 pixels for the controls that matter, with 8 between neighbours. The legal floor in WCAG 2.2 AA is lower, [24 pixels with exceptions](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) (checked 2026-12-31). Enlarge the clickable area with padding, the icon itself can stay small. Two small targets of which one deletes something are never neighbours.

## Done when

- [ ] No page type moves sideways at 320 and 360, found by measuring
- [ ] The main path was done with the keyboard open and with the thumb, on a real phone. If not, the report says "not tested on a phone"
- [ ] Nothing needs hover, and zoom is not blocked
- [ ] The wide view is unchanged, or the change was asked for
