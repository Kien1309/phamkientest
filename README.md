# PKBOSS13 German Academy

A single-page web app for learning German from A0 to B2: a 60-stage guided journey, 3,000+ words with spaced repetition, a two-way German-Vietnamese dictionary, grammar, dialogues, role play, mock exams and quizzes. A PKBOSS13 product.

## Technology
- Plain HTML, CSS and JavaScript in one file (`public/index.html`), no build step
- Hosted on Netlify (static publish of the `public/` folder)

- Installable and usable offline (`public/manifest.webmanifest`, `public/sw.js`)

## Run locally
Open `public/index.html` in a browser, or run `netlify dev --port 8889`.

## Vocabulary data
Extra vocabulary lives in `public/data/a1.json`, `a2.json` and `b1.json`. When the site is served over HTTP, the app fetches these files and merges their words into the built-in word bank (duplicates are skipped).
