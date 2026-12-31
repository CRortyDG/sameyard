# Same Yard

A plain static site. No build step, one tiny Worker for the counts, no tracking. Open `public/index.html`.

- `public/phrases.js`: every joke. Edit this to change the writing.
- `public/config.js`: the site name, tagline and address.
- `public/translate.js`: matches typed text to the closest joke.
- `node check.mjs`: checks the jokes for mistakes. Add phrases after it to see what they translate to.

House rules for jokes: poke both sides evenly, no real people's names, no real tragedies.

Live address: sameyard.fyi, hosted on Cloudflare as static files (`wrangler.jsonc`). Only `public/` is served.
`art/` holds the scripts that draw the banner and the link preview.

`worker.js` runs only for `/live`: one Durable Object counts the population (each browser once) and who is here right now. If it is down, the rest of the site still works.
Try it with `npx wrangler dev`.

Cloudflare deploys `main` by itself once the repo is connected (Workers & Pages, Import a repository, all defaults).
