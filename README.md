<div align="center">
  <img src="public/assets/monogram.svg" alt="" width="96" height="96">
  <h1>Grand Theft Radio</h1>
  <p>The <strong>radio stations we love from games</strong>, in your browser.</p>
  <br>
</div>

You steal a car, your song comes on, and the mission can wait. This site is for that song: pick a
station and listen, without starting the game.

## Why it exists

Because we love the music in these games. Every GTA takes place in its own time, and its radio is how you
hear that time: the songs, the hosts, even the ads. It's a waste that you can't simply put it on.
 
## How it's built

- **The catalogue** (`src/libs/catalogue`): every game and station, in one file.
- **The player** (`src/libs/player`): one audio element that keeps playing while you look around, and puts
  each station where the clock says it is.
- **The pages** (`src/views`): React, with [Grove](https://github.com/valentinvatto/grove) for the
  look.
- **Favorites** (`src/libs/favorites.ts`): kept in the visitor's own browser.
- **The address** (`src/libs/address.ts`): holds the station, so a link or a reload opens with it.
- **Hosting**: plain files on Cloudflare Pages. There is no server and no database.

## Scripts

Run from the repo root.

| Command | What it does |
| ------- | ------------ |
| `pnpm install` | Installs everything. |
| `pnpm dev` | Starts the site on port 5180, reloading on change. |
| `pnpm build` | Builds the site into `dist/`. |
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

 