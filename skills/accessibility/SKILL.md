---
name: accessibility
description: "Use when a site or app must work for people who use a keyboard, a screen reader, zoom or need strong contrast, when someone asks about WCAG, ADA, the European Accessibility Act, an accessibility statement or overlay widget, or says 'I cannot read this', 'tab does not work', or when a form, dialog, menu or custom control is built."
---

# Accessibility

Most damage is done by custom controls and by things that change without a page load. A page of plain HTML is nearly accessible by itself. So use fewer inventions, then test with the keyboard, and run the automatic checker last, because it confirms the easy half and cannot see the rest.

## Steps

1. **Choose the pages that matter:** the path to buy or sign up, login, contact, and one of each template. Not every page.
2. **Keyboard run** on that path, mouse put away. See below. This finds the blockers.
3. **Names and structure:** read the accessibility tree in the browser tools, not the code. Each control needs a name that makes sense alone.
4. **States:** cause an error, open and close a dialog, delete something, load more. Watch the focus and what is announced.
5. **Look:** contrast, zoom to 200 percent, width of 320 pixels, reduced motion.
6. **Automatic checker** (an engine such as axe) on the same pages, and in the tests, so that repaired faults stay repaired (`skill:testing`).
7. **Report** in the shape below. Repair blockers on the main path before polish anywhere.

## Keyboard run

Tab, Shift+Tab, Enter, Space, Escape, arrows. Note each place where:

- you cannot see where you are. A sticky header or cookie bar that fully covers the focused element fails too
- something that reacts to a click cannot be reached
- the focus goes to something invisible, such as a closed menu
- you cannot leave, or Escape does not close
- after closing or deleting, the focus is back at the top of the page

## What agents get wrong

| Habit | Problem | Do |
|---|---|---|
| `div` with `role="button"` and `tabindex` | Space, Enter, disabled and form submit are missing | `<button>`. To go somewhere: `<a href>` |
| `role="menu"` on site navigation | Promises arrow keys that are not there | `<nav>` with a list, and a button with `aria-expanded` |
| `aria-label` on everything | It replaces the visible text. Who says "click Send" to a speech program finds nothing when the label is "Submit form" | The visible text is the name. Extra words come after it |
| Icon buttons in a list all named "Delete" | Which one? | "Delete report.pdf" |
| `alt` guessed from the file name | Noise, or a wrong claim | What the picture is there for. Decoration gets `alt=""`. If you cannot see the picture, ask |
| Placeholder as the label | It goes away while typing | A visible `<label>` |
| Submit button disabled until all is right | Nobody learns what is missing | Leave it active, show the errors on submit |
| Red border as the only error sign | Not seen, not read out | Text at the field, `aria-describedby`, `aria-invalid`, focus on the first wrong field |
| A live region inserted together with its message | Often not announced | An empty `role="status"` is in the page from the start, then put the text in |
| Message that vanishes after three seconds with the only "Undo" in it | Too fast for many | Keep it until closed, or offer undo elsewhere too |
| `aria-hidden="true"` around something that takes focus | Focus on nothing | `inert` for closed or covered parts |
| `outline: none` | Lost | Style `:focus-visible`, contrast 3 to 1 against the surroundings |

**Dialog:** use `<dialog>` with `showModal()`. It makes the page behind it inert and handles Escape. You still set the first focus, a name through `aria-labelledby`, and check that the focus returns to the opener. If the opener is gone, for example a deleted row: focus the next row, or the list heading.

**Page change without reload:** the title must change, and the focus goes to the new `<h1>` (with `tabindex="-1"`). Otherwise a screen reader user hears nothing after the click.

**Login:** let people paste, and let password managers fill in. Blocking paste and asking for characters by position fail the WCAG 2.2 rule on [accessible authentication](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/).

**Drag and drop:** needs a second way with single taps, such as "move up" buttons or a file button.

## Numbers

From [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/), level AA, the version W3C recommends (checked 2026-12-31):

- Text on its background 4.5 to 1. Large text 3 to 1. Borders of inputs, icons and states that carry meaning 3 to 1.
- Text to 200 percent and a width of 320 pixels without loss. Real data tables and maps may scroll.
- Targets 24 by 24 pixels, with exceptions. Aim for 44 (`skill:phone-first`).

Calculate contrast from the final colours, never judge by eye. Check hover, disabled-looking, placeholder and text on pictures. On a picture, measure the worst spot or put a solid ground behind it.

## The law, without playing lawyer

- **EU:** the European Accessibility Act applies since 28 June 2025 and covers e-commerce services. Micro businesses that provide services are exempt (under 10 people, and at most 2 million euros turnover or balance sheet). That exemption does not cover sellers of products on the act's list. Read the [directive](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0882) and a [regulator's guide](https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/) (checked 2026-12-31), then the national law.
- **USA:** the Department of Justice says that the ADA covers what businesses open to the public offer on the web: [ada.gov](https://www.ada.gov/resources/web-guidance/) (checked 2026-12-31).
- Elsewhere: look it up. Public bodies mostly have stricter rules.

**Overlay widgets** that promise compliance with one line of script do not repair the page under them. The US trade regulator [made a seller pay for such claims](https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million) in April 2025 (checked 2026-12-31). Advise against them.

Never write "WCAG compliant" or "fully accessible" because a tool gave full marks. Honest is a statement with what was tested, on which date, the known gaps and a contact that somebody reads.

## Report

| Who is stopped, and where | What happens | Rule | Repair | State |
|---|---|---|---|---|
| Keyboard users, checkout, delivery date | The calendar cannot be opened | 2.1.1 | Real button, or a date field | repaired, tested by keyboard |

Then two lines: what was not tested, and with what (for example "no screen reader used").

## Done when

- [ ] The main path was finished with the keyboard alone, in a real browser
- [ ] Errors, dialogs, deleting and page changes were tried, not only looked at in code
- [ ] Contrast was calculated, zoom and 320 pixels were looked at
- [ ] The checker runs in the tests, and its result is not called compliance
- [ ] The report names what was not tested. If nobody used a screen reader, it says so
