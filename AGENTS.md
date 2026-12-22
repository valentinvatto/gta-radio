# Working on Grand Theft Radio

A website that plays the radio stations from the GTA games: React, Vite and TypeScript, styled with Bulma
and Sass. There is no server and no database.

The code is the guide. Before you write something, open the closest thing that already exists and copy its
shape: its files, names, order and comments.

## What must stay true

- `src/libs/catalogue/parts/series.ts` names every game and station. Everything else is worked out from it.
  An id is lowercase words with dashes, because it is also its picture's file name.
- Audio comes only from archive.org, and nothing is fetched before someone presses play. Never put audio in
  this repo.
- One audio element, in `src/libs/player/`, sits above the pages, so the music never stops when the page
  changes. Components reach it only through `usePlayer()`.
- A new page needs a route in `src/app.tsx`, a tab title and a line in `public/sitemap.xml`. What search
  engines read is written by hand in `index.html`.
- Never add a `404.html`: Cloudflare Pages would stop answering every address with the one page.
- Nothing a visitor chooses leaves their browser, and no script, font or style loads from someone else's
  server.
- Texts sound like one fan talking to another: plain, short, never salesy.

## Every change

- Use `pnpm`, never npm or yarn.
- Bulma's classes first, Sass in `src/theme/` for the rest, with the colours and fonts from
  `src/theme/base/_tokens.scss`.
- Look at a visible change on a phone (320 px and up) and on a wide screen, and use it with the keyboard.
- Test logic that could quietly give a wrong answer, in `tests/unit/`. Never test looks or wording.
- Run `pnpm check` before you call it done. Fix what it finds, never silence it.
- A new or changed command goes in the README's table.

## Versions

- Add a line under `## Unreleased` in `CHANGELOG.md`, written for visitors.
- Run `pnpm version:check` at the end. If it asks for a new version, propose one: major when saved links
  break, minor for a new feature, patch for the rest. Once the maintainer agrees, run `pnpm bump <version>`;
  never edit the version by hand.
- `pnpm ship` puts the site online. Run it only when the maintainer asks for exactly that; `--dry` only
  checks.
