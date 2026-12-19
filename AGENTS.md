# Agent instructions

Instructions for AI coding agents working in this repo. Apply them to the work at hand; do not
reformat or reorganize unrelated files.

## This project

- **Product:** Grand Theft Radio, a website that plays the radio stations fans love from games.
- **Audience:** fans, on a phone as often as at a desk.
- **Voice:** one fan talking to another. Short, warm and plain; never corporate, never salesy.
- **Import alias:** `@radio/*` for `src/*`.

## Stack and layout

TypeScript everywhere. React + Vite single-page app, Grove, React Router. One package, pnpm. No
server and no database: the build is plain files on a static host.

The layout below is a map, not a template: folders appear when they are needed.

```text
index.html              the one page; what search engines and link previews read
public/                 only files that need a fixed URL
src/
  main.tsx              mounts React, Grove's CSS and src/theme; wiring only
  app.tsx               the providers and the route list: path -> view; wiring only
  theme/                every style the app adds: index.scss + base/ layout/ components/ views/
  views/                one folder per view: what a route shows
    <view>/
      index.tsx           the view component; composes the parts below
      types.ts
      hooks/              hooks only this view uses
      components/         the view's regions
  components/           shared UI built from Grove
    layout/               the app's frame: header, footer, what stays on every page
  libs/                 code used by 2+ views, named for what it does
    <thing>.ts            one file until it has parts of its own
    <thing>/              index.ts holds its main code; types.ts and parts/ when needed
tests/
  unit/                 Vitest, mirrors src/
scripts/                repo-wide commands, one folder each, run by their name in package.json
.plans/                 gitignored; the project-planner skill writes one plan per feature here
```

- A view is what a route shows. The route list only maps paths to views; no UI or logic in it.
- A thing is one file until it has parts of its own; then it becomes a folder with the same
  name (`<thing>.ts` -> `<thing>/`). Imports do not change.
- Hooks and logic start inside their view. Move them to `src/libs/` only when a second view needs
  them. Components follow the same rule (`guidebook-web`, Components).
- A type goes in the `types.ts` of the folder that owns it; a type only one file uses stays there.
- Use `pnpm` (never npm/yarn). Pin every dependency to an exact version, and say in your report why
  a new one is needed.
- **Grove** is the design framework. Use as much of it as possible: its built CSS, components and
  props come before anything of our own. Never change Grove's shared components from this repo.
- Style with **Tailwind utility classes first**, and Sass only for what classes can't say well: a
  precise value, one of Grove's tokens, `color-mix()`, hover and focus states, nested parts. No
  CSS-in-JS or other systems.

## Tests

Test enough to trust the app for the audience above, not to prove every detail of it. These rules
win over any skill:

- Name the failure a test would catch and who it would hurt. No clear answer, no test; most
  changes need none.
- Spend effort by damage: the essentials for a main task and for a rule that could quietly give a
  wrong answer, nothing for a cosmetic flaw.
- Test what the app does, never how it looks, what it says, or that a library does its own job.
- Add an end-to-end flow only with the developer's yes.

Logic is tested in `tests/unit/` (Vitest, mirrors `src/`), never in a file beside the code.

**Required:** before you write, change, fix, debug, review or run any test (anything under
`tests/`, a `*.test.ts` file, a mock or factory), load the `guidebook-tests` skill first.
Do not work from memory.

## Code quality

Universal principles. The guidebooks (see Skills) make them concrete.

Names in examples are illustrative, and `<names>` are patterns; use the project's own names.

**Structure**

- Organize by responsibility. Name files by role or feature, never `utils.ts` / `lib.ts`: put code
  in the file that owns it.
- Make it clear how code is coupled. A folder whose files work together has one entry file,
  usually `index.ts`, where a reader starts: it either wires the other files together or is the
  main file the others support. The app's own entry file (`index.ts`, `main.tsx`) only starts and
  wires.
- When a folder grows, group related files into subfolders named for what they are. Group by
  meaning, not by file kind, unless the layout above defines a folder that groups by kind; a folder
  with one or two files does not need subfolders.
- Create files only when the responsibility exists. No empty placeholders or extra layers, and no
  options or settings for cases that do not exist yet. The simplest thing that works wins.
- File and folder names are camelCase (`<thing>Card.tsx`, `edit<Thing>Dialog.tsx`), never
  kebab-case, except names a tool fixes and names that are part of an address.

**Imports**

- At the top. A file with six imports or fewer has one sorted list: no headings, no blank lines,
  npm packages first, then the rest from shortest to longest line.
- Above six, npm packages come first with no heading, then every kind of import under its own
  heading, however few it has, with a blank line between groups. An import never sits under
  another kind's heading (a type never under `// Dependencies`). The headings,
  in this order (skip empty ones):

  ```ts
  // Theme           stylesheets, in the order they must load
  // Views           the views a route shows
  // Components      this view's or folder's own parts
  // Shared          components from src/components/, and another view's
  // Grove           everything from Grove, icons included
  // Dependencies    this app's other code: libs, hooks
  // Types           type-only imports
  ```

- Within a group, order from shortest to longest line. Keep side-effect import order when it
  matters; correctness beats sorting.
- Imports from another folder use the app's alias (see This project); `./` for files beside it,
  and relative paths inside one `libs/<thing>/`.

**Comments and docs**

- Comment what the code can't say: why it's done this way, a limit, or a consequence. Keep it
  as short as it can be; one line is fine, and often none is needed. Don't describe what the
  code already shows. Plain prose; no JSDoc tags except where they do something (`@deprecated`, or
  the types `tsc` reads in `.mjs` files).
- A function gets a doc comment only when its name and types leave something out; the comment
  says that thing.
- Never put a comment above a type or interface declaration itself; it describes itself. A
  property inside it gets a comment only when that adds what its name and type don't say (a
  unit, a limit, what null means): a one-line `/** */` above it, so it shows on hover. A
  comment on `fieldValue: string` adds nothing.
- For a variable or one-line registration, a short trailing comment beats a block above it.
  Consecutive variables that each need one all use trailing comments.

**Order inside a file**

- A file reads top-down: what it uses, what it offers, then the private details. Related code
  stays together under short headings named for its content. No comment at the top saying what the
  file is; its name does that.
- Always: imports, `// Constants`, what the file offers, then `// Internals`: the small parts and
  helpers this file needs; one is exported only when a file beside it uses it too.
- Component: `interface Props` first, then the component. Inside it: `// Data` (the hooks it reads
  from), `// State` (state, refs), `// Derived values`, `// Effects`, `// Handlers`, then the
  `return`. The finer rules (comments, grouping, naming handlers) are in `guidebook-web`.
- Same kind of file, same order, so a reader always knows where to look.

**Safety**

- Secrets live in env files that are never committed and never reach the client.
- Text renders as text, never through `dangerouslySetInnerHTML`.
- Validate anything that comes from the address or the browser's storage before using it.
- A script, font or style from someone else's server needs the developer's yes: it sees every
  visitor.

## Web code rules

**Required:** before you create, change, rename, move, remove, debug or review anything in `src/`,
`public/` or `index.html`, or before you investigate a bug or explain how the site works, load the
`guidebook-web` skill first. It holds the detailed rules for Grove, styles, components and state,
and the playbooks for the tasks that come back. Do not work from memory. These rules always hold,
even if you have not loaded it yet:

- Use Grove's components and tokens as they are; never rebuild one or restyle it in a view.
  Changes to Grove happen in Grove, not here.
- Only the classes in Grove's built CSS exist; any other class silently does nothing. Tailwind
  classes first; Sass only in `src/theme/`.
- One main component per file: a PascalCase named export in a camelCase file.

## Versioning

- `package.json` holds the one version. Never edit it by hand; set it with `pnpm bump <version>`.
- When developing several features, work on a `release/<version>` branch, and bump the version
  once, just before merging it.
- Before the done report, run `pnpm version:check`. If it asks for a new version, then in the
  done report:
  1. Propose a `CHANGELOG.md` line written for visitors, and the next version: **major** for a
     change that breaks links people saved, **minor** for a new feature, **patch** for anything
     else.
  2. Ask the developer to confirm both.
  3. After a yes, add the line under `## Unreleased` and run `pnpm bump <version>`.
- Run a command that releases or puts the site online only when the developer asks for exactly that.

## Before you finish

- Check every point a change affects (callers, shared types, styles, the README), and run what
  exists. Whether it needs a new test is decided in Tests above.
  - `pnpm check`: lint, format, types, tests and the build. GitHub runs the same; keep them equal.
  - A visible change: also look at it in the browser, at phone width and wide, and by keyboard.
- Fix the cause of every error, warning, or failing test; never silence it (disable comments,
  casts, skipped tests, empty catches, loosened config).
  - One exception: a cast, or a `@ts-expect-error`, is allowed where TypeScript cannot express
    something the code guarantees. Keep it to one place and comment why it is true. Never use it to
    hide an error you do not understand.
- Report every finished feature or large task with the `done-report` skill: what was done, what
  was run, and what failed or could not be verified. Never end such work with a free-form summary.
- Offer ownership through the `done-report` buttons ("Would you like me to help you take full
  ownership of this code, so you understand it better?") when a change carries decisions the
  developer must stand behind: new systems or features, and anything costly if wrong, even if easy
  to revert. Not for routine, contained changes whose effect is obvious from the diff. Judge the
  whole task, not just the last edit; when unsure, offer.
- Never touch git state (commits, branches, tags, remotes) unless asked.

## Skills

Skills come from two places: `.claude/skills/` (this repo's own) and plugins installed in Claude
(shared across projects). Look locally first, then in plugins; a plugin skill may be named
`plugin:skill`. If a skill named below exists in neither, say so and name the plugin to install;
never improvise its steps from memory.

- Work in `src/`, `public/` or `index.html`: load the `guidebook-web` skill first, whether you add,
  change, fix or review. Required.
- Work in `scripts/` or `.github/`: load the `guidebook-scripts` skill first. Required.
- Any test work: load the `guidebook-tests` skill first. Required.
