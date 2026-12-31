---
name: design-direction
description: "Use when a page or app must be designed or redesigned, when someone says 'make it look good', 'modern and clean', 'it looks like a template', 'it looks AI-made', 'more premium', or when colours, fonts and layout have to be chosen before the first screen is built."
---

# Design direction

Without a direction you will produce the average of all websites. It looks fine and nobody remembers it. The cure is not more decoration. It is one idea taken from the business itself, turned into fixed values before any page is built.

## Steps

1. **Collect the material.** Ask for or look up what is real in this trade: its objects, papers, tools, places, units, the words on its signs. A repair shop has tags, a baker has a daily list, an accountant has ruled columns. Also collect the real content: true product names, prices, photos that exist. If there are no photos, the design may not depend on photos.
2. **Set the job of the screen.** Sell (read once, decide), work (used all day) or read (stay for minutes). It decides density: a screen people work on is tight and calm, and its best detail is speed.
3. **Write the idea in one sentence:** "This looks like a ___, because the customer ___." Make three, from three different sources. Throw away each one that a business in another field could use too. Show the user the best, or the best two when they are close.
4. **Fix the seven choices** below, with values. A choice without a value is not made.
5. **Build one real screen**, the most important one, with real content and also the ugly case: the longest name, no picture, zero items, an error.
6. **Run the three tests**, repair, and only then build further pages.
7. **Save it** as tokens in code plus a `design.md` with the sentence, the values and the "never" list.

An existing brand or design system wins over your idea. Then the task is to use it better, not to replace it.

## The seven choices

| Choice | Decide exactly | Default that gives you away |
|---|---|---|
| Ground | One background value, one text value. Not pure white by habit | White with grey cards, or cream with a serif headline and a brown-orange accent, or near black with one neon colour |
| Accent | One colour and the only places it may appear, for example buttons and the current state | Purple to blue gradient, accent on everything |
| Type | One family with a real reason, at most two. Sizes as a list | The same neutral sans for everything, all headlines bold and tight |
| Scale | Jump between headline and body. 3 to 1 or more on a selling page, under 2 to 1 on a working screen | Five sizes that hardly differ |
| Layout | Where the weight sits: left column, one wide object, a table, a strip | Everything centred, everything in equal cards |
| Edges | One rule for corners, lines and shadows. One of the three does the separating | Big radius plus border plus soft shadow, all at once |
| Signature | The one thing people will describe to a friend. It carries information | A blob, a grid pattern, a glow |

One loud thing per page: if the type is loud, colour and layout stay quiet. Spend the effort on the signature and keep the rest plain.

Three worked examples from trade to values: [references/examples.md](references/examples.md). They show the way of thinking. Do not copy one: the third site with the same values is a template again.

## Replace on sight

| Template habit | Why it fails | Do this |
|---|---|---|
| Small pill above the headline ("New", "AI-powered") | Says nothing the headline could not | Delete it |
| Headline, line, two buttons, all centred | The visitor sees no product | Show the thing itself first: the product screen, the price list, a filled example |
| Three equal cards, icon, title, two lines | Claims all weigh the same, icons add nothing | Pick the strongest claim and prove it large. The rest becomes a plain list |
| Row of grey customer logos, stars, "10,000+ users" | Often invented | Only real and permitted ones. Otherwise a fact that can be checked |
| Emoji or generic icons as bullets | Decoration without meaning | Numbers when order matters, else nothing |
| Every section fades in while scrolling | Slows reading, and content is missing when the script fails | One movement that explains something, or none |
| Invented dashboard in a tilted laptop | Nobody believes it | A real screen, cropped to the part that matters |
| Every section the same height and rhythm | The eye finds no main point | One section clearly larger, two much smaller |

Moving from one row of defaults to the next is no direction. If your page is now cream with a serif and thin lines instead of purple with cards, you have changed template.

## The three tests

1. **Swap test.** Put a competitor's name and logo on the page. If nothing feels wrong, there is no direction yet. Go back to step 3.
2. **Squint test.** Blur a screenshot until text cannot be read. One thing must stand out, and it must be what the visitor should do or see first.
3. **Five words test.** Describe the page without colour words and without "clean" or "modern". "The one with the repair tag you fill in" passes.

Look at real screenshots, on a phone width and a wide one. Reading your own code is not looking. If you cannot open a browser, say that nobody has seen the page yet.

## Limits that hold for every direction

- Lines of body text 45 to 75 characters, body size 16 pixels or more on pages that are read.
- A web font costs loading time: at most two files before the first text, with a fallback of similar width (`skill:speed`).
- Check that the font has every letter your languages need, and tabular figures if you show columns of numbers.
- Contrast and focus rules are in `skill:accessibility`, small screens in `skill:phone-first`. A direction that fails there is not finished.
- A dark version doubles the work of every later screen. Build it when users ask or the job happens in the dark.

## When the user pushes back

- "Make it more modern": ask for one site they like and one they do not, and what exactly in each. Then change one of the seven choices, not all.
- "Copy this site": take its structure or its density, not its look, texts or pictures.
- The third round without agreement: stop polishing. The one sentence is wrong, or nobody has decided who the site is for.

## Done when

- [ ] The one sentence names something from this trade, and all seven choices have values
- [ ] One real screen exists with real content, and the ugly case was looked at
- [ ] All three tests were done on screenshots, and the result is told honestly
- [ ] No customer, number, quote or logo is invented
- [ ] `design.md` and the tokens are saved
