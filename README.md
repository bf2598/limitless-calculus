# ∞ Limitless: A Student's Guide to Calculus

Limitless is a three-page website that teaches the basics of Calculus 1 (limits, derivatives and integrals) in plain language. Students can read short lessons, work through examples one step at a time, and test themselves with practice problems.

It's built with plain HTML, CSS and jQuery, with no build step or framework, and works on desktop and mobile.

**Live site:** <https://bf2598.github.io/limitless-calculus/>

## Getting Started

### View the site

The quickest way is to visit the [live site](https://bf2598.github.io/limitless-calculus/), which is hosted free on GitHub Pages.

### Run it on your computer

You only need a web browser. Download or clone the project, then open `index.html`.

```bash
git clone https://github.com/bf2598/limitless-calculus.git
cd limitless-calculus
open index.html
```

On Windows, double-click `index.html` instead of running `open`.

The page fonts (Google Fonts) and jQuery load from the web, so you need an internet connection for the site to look and work as intended.

### Run a local server (optional)

To test the site the way a web host serves it, start a simple server from the project folder:

```bash
python3 -m http.server 8000
```

Then go to <http://localhost:8000>.

### Project structure

```text
limitless-calculus/
├── index.html      Home page
├── concepts.html   Lessons on limits, derivatives and integrals
├── practice.html   Practice problems, study tips and resources
├── css/style.css   All styles, colors and responsive layout
├── js/script.js    jQuery interactions
├── images/         Graphs and formula images
├── FEATURES.md     Detailed feature list
└── PROMPT_LOG.md   Log of AI-assisted work
```

## Features

### Pages

- **Home** – An introduction to calculus with:
  - cards on the three big ideas and on real-world uses in physics, medicine and economics
  - a heart drawn with parametric equations
  - an interactive section on the Gaussian integral
- **Concepts** – Short lessons on limits, derivatives and integrals, with a table of derivative rules and the Fundamental Theorem of Calculus.
- **Practice** – Nine problems with answers you can open and close, plus study tips and links to free resources.

### Interactive features (jQuery)

- **Step-by-step examples** – Each of the six worked examples on Concepts shows one step at a time, then lets you start over.
- **Area slider** – On Home, a slider adds up 1,000 thin rectangles under the bell curve. The area gets closer to √π as you widen it.
- **Show/hide all answers** – One button opens or closes every practice answer at once.
- **Back-to-top button** – Appears after you scroll down and smoothly scrolls you back up.
- **Animations** – Page headers fade in, the integral image fades in when you scroll to it, and cards lift when you hover over them.
- **Up-to-date footer** – The copyright year updates automatically.

### Design

- **Responsive layout** – Built with CSS Grid and Flexbox. Columns stack on screens 800px wide or narrower.
- **Consistent style** – Shared colors set as CSS variables, Fraunces headings and Inter body text.
- **Readable math** – Formulas use HTML entities and superscripts, and a custom `.frac` class stacks fractions.
- **Sticky navigation** – The menu stays at the top while you scroll and highlights the current page.
- **No-JavaScript fallback** – The practice answers use the HTML `<details>` element, and the worked examples show every step if JavaScript is off.

See [FEATURES.md](FEATURES.md) for how each feature works.

## Project Summary

Limitless was designed and hand-coded as a student project to make calculus less intimidating. Each idea is explained in everyday words, with examples that build from easy to slightly harder.

The original site was hand-built, including the layout, styling, Home page, lessons, practice problems and the first jQuery interactions. Later work was AI-assisted:

- restoring the cut-off endings of two pages
- adding the Gaussian integral section and its area slider
- writing new step-by-step examples for the Concepts page

[FEATURES.md](FEATURES.md) shows exactly which parts are which, and [PROMPT_LOG.md](PROMPT_LOG.md) records every AI-assisted change.

**Built with:** HTML5, CSS3, JavaScript, [jQuery 3.7.1](https://jquery.com), and [Google Fonts](https://fonts.google.com) (Fraunces and Inter).

**Hosting:** [GitHub Pages](https://pages.github.com), published from the `main` branch.

**Contact:** [brf2598@nyu.edu](mailto:brf2598@nyu.edu)
