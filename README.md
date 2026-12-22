<div align="center">
  <h1><img src="public/assets/monogram.svg" alt="" width="96"><br>Grand Theft Radio</h1>
  <p>The <strong>radio stations from the GTA games</strong>, in your browser.</p>
  <p><a href="https://grandtheftradio.pages.dev"><strong>Start listening →</strong></a></p>
  <br>
</div>

You steal a car, your song comes on, and the mission can wait. This site is for that song: pick one of 95
stations from seven games and listen, without starting the game. A station keeps going while you're away,
like the radio in a car, and you join it where it is right now.

All it needs is a browser. The recordings stream from [archive.org](https://archive.org), where other fans
saved them; the site hosts no audio, charges nothing, and isn't affiliated with Rockstar Games or Take-Two
Interactive.

## How it's built

- **Catalogue** (`src/libs/catalogue/`): every game and station, named in one file.
- **Player** (`src/libs/player/`): the one audio element, which keeps playing while you look around and puts
  each station where the clock says it is.
- **Pages** (`src/views/`): one folder per page, in React.
- **Frame** (`src/components/layout/`): what stays around the pages: header, library and player.
- **Look** (`src/theme/`): [Bulma](https://bulma.io) with our own colours, fonts and Sass.
- **Pictures** (`public/assets/`): the station covers and game logos, named after the ids in the catalogue.
- **Commands** (`scripts/`): what sets a version, releases it and puts the site online.

There is no server and no database: favorites, volume and the last station stay in the visitor's own browser.

## Setup

You need [Node](https://nodejs.org) 22.22 or newer.

1. **Get pnpm**, at the version this repo names:

   ```bash
   npm install --global pnpm@12.23.0
   ```

2. **Install the packages:**

   ```bash
   pnpm install
   ```

3. **Start the site**, then open <http://localhost:5180>:

   ```bash
   pnpm dev
   ```

If a station says **No signal**, archive.org is busy or down. The site itself is fine: try another station, or
the same one a minute later.

## Development

Run `pnpm dev`, and the page follows your changes as you save. Run `pnpm check` before you open a pull request;
GitHub runs the same.

## Scripts

Run them from the repo root.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the site on port 5180. |
| `pnpm build` | Builds the site into `dist/`. |
| `pnpm preview` | Serves the built site, to look at it before it ships. |
| `pnpm check` | Runs lint, format, types, tests and the build. |
| `pnpm lint` | Looks for mistakes with Oxlint. |
| `pnpm format` | Formats every file with Prettier. |
| `pnpm format:check` | Says which files aren't formatted. |
| `pnpm typecheck` | Checks the types of the site, the tests and the scripts. |
| `pnpm test` | Runs the tests once. |
| `pnpm bump <version>` | Sets the version and dates its section in `CHANGELOG.md`. |
| `pnpm version:check` | Says whether this branch needs a new version. |
| `pnpm ship` | From `main`: checks everything, releases the version on GitHub and puts the site online. |
| `pnpm ship release` | Only makes the release. |
| `pnpm ship site` | Only puts the released version online, to finish after a failure. |

Add `--dry` to a `ship` command to see what it would do, without doing it.

## 👋 Heads up: AI agents work here too

- **[AGENTS.md](AGENTS.md)**: what must stay true in this project, and what to do with every change. It is short,
  and works for people too.
