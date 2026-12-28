# AGENTS.md

- The whole app lives in `public/index.html` (inline CSS + JS, Google Fonts loaded from CDN).
- No framework, no package.json, no build step. `netlify.toml` publishes `public/` directly.
- Keep it dependency-free; edit the single HTML file in place.
- Extra vocabulary JSON files live in `public/data/` (a1/a2/b1.json) and are fetched by the app at runtime.
