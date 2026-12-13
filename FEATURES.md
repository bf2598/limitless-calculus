# Features

✅ = finished and in place

## Hand-built

Coded by hand by the site's author, before any AI assistance.

### Site-wide

- ✅ **Shared design** – One stylesheet (`css/style.css`) styles all three pages. Colors are CSS variables; Fraunces (headings) and Inter (body) load from Google Fonts.
- ✅ **Sticky navigation** – The header stays at the top while scrolling. An `active` class highlights the current page.
- ✅ **Responsive layout** – CSS Grid and Flexbox layouts. At 800px and below, columns and cards stack, the nav goes vertical, and the main heading shrinks.
- ✅ **Math formatting** – Formulas use HTML entities and superscripts in a `.formula` box. A `.frac` class stacks fractions using Flexbox.
- ✅ **Footer** – Site name, contact email, and a copyright year that jQuery keeps current. (Restored on Concepts and Practice; see [AI-assisted](#ai-assisted).)

### Home (`index.html`)

- ✅ **Hero** – Intro, two buttons to the other pages, and a captioned graph of the area between two curves.
- ✅ **The three big ideas** – Cards for limits, derivatives and integrals, each with an example formula.
- ✅ **Calculus is everywhere** – Cards on uses in physics, medicine and economics.
- ✅ **Heart curve** – An image of a heart-shaped graph beside the parametric equations that draw it.
- ✅ **Call to action** – A banner linking to the practice problems.

### Concepts (`concepts.html`)

- ✅ **Limits lesson** – Plain-language explanation of what a limit is and when to simplify first. The examples are now [AI-assisted](#ai-assisted).
- ✅ **Derivatives lesson** – Explains slope and the tangent line, with a table of four derivative rules. The examples, including those in the table, are now [AI-assisted](#ai-assisted).
- ✅ **Integrals lesson (opening)** – Introduces integrals as reverse derivatives and as area. The rest of the lesson is [AI-assisted](#ai-assisted).

### Practice (`practice.html`)

- ✅ **Nine practice problems** – Three each on limits, derivatives and integrals. Answers open and close with the HTML `<details>` element, so no JavaScript is needed.
- ✅ **Patterned hero** – A repeating background image with a translucent cream overlay to keep the text readable.
- ✅ **Study tips and free resources** – Three tips, plus links to Khan Academy, Paul's Online Math Notes and Desmos that open in new tabs.
- ✅ **Show/hide all answers** – `script.js` adds a button that opens or closes every answer at once and updates its own label.

### Interactions (`js/script.js`, jQuery)

These run on all three pages.

- ✅ **Hero fade-in** – The title section fades in over 0.8 seconds on page load.
- ✅ **Card hover lift** – Hovering adds a `lift` class that raises the card and adds a shadow.
- ✅ **Back-to-top button** – Appears after scrolling past 400px and scrolls smoothly to the top when clicked.

## AI-assisted

Everything added from 2026-12-12 onward.

- ✅ **Integrals lesson (rest of section)** – Finishes the cut-off sentence in `concepts.html`, then adds an explanation of + C and a "Finding an area" part with the Fundamental Theorem of Calculus (`calc1.jpg`).
- ✅ **Link to practice** – A button at the end of Concepts that leads to the practice problems.
- ✅ **Restored page endings** – Adds the missing footer and script tags to `concepts.html` and the missing end of the footer and script tags to `practice.html`, copied from the hand-built Home page. This gets the hand-built jQuery features running on both pages.
- ✅ **Gaussian integral section** – A Home page section with `integral.jpg` and a plain-language description of why a curve that never ends can have a finite area. jQuery fades the image in the first time it's scrolled into view.
- ✅ **Area slider** – jQuery adds a slider under the description. As it moves, the script adds up 1,000 thin rectangles under the bell curve from −b to b and shows the area getting closer to √π.
- ✅ **New Concepts examples** – Six worked examples, two each for limits, derivatives and integrals, plus new examples in the derivative rules table. They replace the earlier ones.
- ✅ **Step-by-step examples** – jQuery hides each example's steps and adds a button that fades them in one at a time, then offers "Start over". Without JavaScript, all the steps simply show.

## Notes

- `concepts.html` and `practice.html` were found cut off on 2026-12-12 and their endings were rebuilt the same day. The new Integrals text is a replacement, not the author's original wording.
- `abccalc.jpg` in `images/` isn't used by any page.
