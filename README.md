<div align="center">
  <img src="assets/monogram.svg" alt="" width="96" height="96">
  <h1>Grand Theft Radio</h1>
  <p>The <strong>radio stations we love from games</strong>, in your browser.</p>
  <br>
</div>

You steal a car, your song comes on, and the mission can wait. This site is for that song: pick a
station and listen, without starting the game.

It starts with Grand Theft Auto: 97 stations from GTA VI, GTA V, GTA IV, San Andreas, Vice City
Stories, Vice City and GTA III. Other games we love can join later.

Like in the games, the stations never stop. You tune in to the middle of a song, and so does everyone
else who is listening. Rather listen your way? Drag the line, and live stays off until you want it back.

## Why it exists

Because we love the music in these games. Every GTA takes place in its own time, and its radio is how you
hear that time: the songs, the hosts, even the ads. It's a waste that you can't simply put it on.

We would happily buy these stations on disc, but we know that's not something for sale. They're not easy to
come by, so a few fans recorded them instead. It's a project made out of love for the music, and nothing more.

## Where the music comes from

From [archive.org](https://archive.org), where other fans saved it. This project hosts none of the
files; it only plays them from there:

[GTA V](https://archive.org/details/gta-v-radios) ·
[GTA IV](https://archive.org/details/gta-iv-radio) ·
[San Andreas](https://archive.org/details/gta-sa-radios) ·
[Vice City Stories](https://archive.org/details/gta-vice-city-stories) ·
[GTA III](https://archive.org/details/gta3radio)

## How it's built

- **The catalogue** (`src/catalogue`): every game and station, in one file.
- **The player** (`src/player`): one audio element that keeps playing while you look around, and puts
  each station where the clock says it is.
- **The pages** (`src/views`): React, with [Grove](https://github.com/valentinvatto/grove) for the
  look. The build writes each page as a finished HTML file, so search engines can read it.
- **Favorites and the picked game** (`src/favorites`, `src/category`): kept in the visitor's own browser.
- **Hosting**: plain files on Cloudflare Pages. There is no server and no database.

## Add a station

1. Add its line under its game in [src/catalogue/index.ts](src/catalogue/index.ts). `file` is the
   file's exact name on archive.org.
2. Put its cover in `assets/stations/<game id>/<station id>`, square, as SVG, PNG, WebP or AVIF. Without
   one, the station gets a plain cover.

A new game goes in the same file, with its logo in `assets/games/logos/<game id>.png` (at most 360 × 300) and a
square background in `assets/games/backgrounds/<game id>.svg`. It gets its own button on the homepage and its
place in the downloads.

## Development

You need Node 22.22 or newer, and a GitHub token for [Grove](https://github.com/valentinvatto/grove#setup),
which GitHub asks for even when a package is public. Once per computer, make a classic token with only
`read:packages` and save it outside this project:

```bash
npm config set --location=user //npm.pkg.github.com/:_authToken YOUR_TOKEN
```

Then run `pnpm install`, then `pnpm dev`, and open `http://localhost:5180`.

## Putting it online

`pnpm ship` makes a GitHub release and pushes the built site to the `dist` branch. Cloudflare Pages
serves that branch as it is. To connect it, once, after the first `pnpm ship`:

1. In Cloudflare, create a **Pages** project from this GitHub repo.
2. Pick `dist` as the **production branch**. Leave the **build command** empty, and the **build output
   directory** at `/`.
3. In **Settings → Build → Branch control**, set preview branches to **None**. The other branches hold
   source code, not a site.

A blank page whose console says `Failed to load module script` means that Cloudflare serves the source code of
`main` instead of `dist`: check step 2.

The site's own address is in [src/seo/site.ts](src/seo/site.ts). Change it there when the domain
changes: search engines and link previews use it.

## Scripts

Run from the repo root.

| Command | What it does |
| ------- | ------------ |
| `pnpm install` | Installs everything. |
| `pnpm dev` | Starts the site on port 5180, reloading on change. |
| `pnpm build` | Builds the site into `dist/`, one HTML file per page. |
| `pnpm preview` | Serves the built site. |
| `pnpm check` | Runs every check below and the build; GitHub runs the same. |
| `pnpm lint` | Lints everything. |
| `pnpm typecheck` | Typechecks the site, the tests and the scripts. |
| `pnpm test` | Runs the tests. |
| `pnpm format` | Formats every file; `pnpm format:check` only reports. |
| `pnpm bump <version>` | Sets the new version and dates the notes in `CHANGELOG.md`; see [AGENTS.md](AGENTS.md#versioning). |
| `pnpm version:check` | Checks that a change to what ships has a bigger version than main. |
| `pnpm ship` | From `main`: checks, releases the version and puts the site online. `--dry` only checks. Needs [`gh`](https://cli.github.com), logged in. |
| `pnpm ship:site` | Puts a released version online again, if `pnpm ship` could not finish; `--dry` only builds. |

## Contributing

Code conventions are in [AGENTS.md](AGENTS.md). They are written for AI agents, but work for people
too.

## 👋 Heads up: AI agents work here too

AI coding agents are guided here, so their code keeps the same quality:

- **`AGENTS.md`**: how we code. Quality, structure, the stack. General enough to reuse in another
  project.
- **Guidebooks** ([.claude/skills/](.claude/skills/)): how we work in this repo. Detailed rules
  and playbooks, written as **patterns, not specific files**, so they don't go stale.
- **The [hook](.claude/hooks/guidebooks.mjs)** makes it work: an agent can't edit the code until it
  has loaded the matching guidebook.

---

Not affiliated with Rockstar Games or Take-Two Interactive.
