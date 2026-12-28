# AGENTS.md

- The whole app lives in `public/index.html` (inline CSS + JS, Google Fonts loaded from CDN).
- No framework, no package.json, no build step. `netlify.toml` publishes `public/` directly.
- Keep it dependency-free; edit the single HTML file in place.
- Extra vocabulary JSON files live in `public/data/` (a1/a2/b1.json) and are fetched by the app at runtime.
- Progress is stored in localStorage under `pkb13`, keyed by "article + word". Keep that key format and the v3 migration in `clean()`.
- When `index.html` changes in a release, bump the cache name in `public/sw.js`.
- AI features call `netlify/functions/ai.mjs` (`/api/ai`), which talks to Gemini. The key is the Netlify environment variable `pkboss13`. Never put the key in the repo or the page.
- Ask the owner before every push: `main` deploys to the live site.
