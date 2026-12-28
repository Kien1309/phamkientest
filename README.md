# PKBOSS13 German Academy

A single-page web app for learning German from A0 to B2: vocabulary, flashcards, grammar, dialogues and quizzes. A PKBOSS13 product.

## Technology
- Plain HTML, CSS and JavaScript in one file (`public/index.html`), no build step
- Hosted on Netlify (static publish of the `public/` folder)

## Run locally
Open `public/index.html` in a browser, or run `netlify dev --port 8889`.

## Vocabulary data
Extra vocabulary lives in `public/data/a1.json`, `a2.json` and `b1.json`. When the site is served over HTTP, the app fetches these files and merges their words into the built-in word bank (duplicates are skipped).
