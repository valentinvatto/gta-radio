# Agent instructions

Instructions for AI coding agents working in this repo. Apply them to the work at hand; do not
reformat or reorganize unrelated files.

## This project

- **Product:** Grand Theft Radio, a website that plays the radio stations fans love from games. It
  starts with Grand Theft Auto; other series may join.
- **Audience:** fans, on a phone as often as at a desk. It must be easy to find, quick to open and
  play on the first press.
- **Promises:** it hosts no audio, charges nothing, asks for no account, and is not affiliated with
  the makers of the games.
- **Voice:** one fan talking to another. Short, warm and plain; never corporate, never salesy.

## Stack and layout

TypeScript, React and Vite, with React Router. A static site: no server and no database. One
package, pnpm.

```text
src/
  main.tsx        starts the app in the browser
  app.tsx         the app at a glance: its providers, and which view each address shows
  catalogue/      every series, game and station, and what is worked out from them
  player/         the one audio element, and the state the pages read
  favorites/      the stations the visitor loves
  category/       the list picked on the homepage
  storage/        how a choice is kept in the visitor's browser
  views/          one folder per view: what a route shows
  components/     shared UI; layout/ is the frame around every page
  seo/            each page's title and description, and the files search engines read
  theme/          every style the site adds
assets/           pictures the code imports, and the README's logo
public/           only files that need a fixed address
scripts/          repo-wide commands run from the root
tests/            Vitest, mirrors src/
```

- The layout is a map, not a template: folders appear when they are needed.
- Use `pnpm` (never npm/yarn). Pin every dependency to an exact version. Add one only for a real need,
  and say why in your report.
- **Grove** is the design framework. Use its components as they are; changes to Grove happen in Grove,
  never from this repo.
- Style with Grove's props first, and plain CSS in `src/theme/` only for what they can't say. No
  Tailwind, Sass, CSS-in-JS or other systems.
- `dist/` is built, never edited, and never committed to a source branch.

## Tests

Test enough to trust the app for the audience above, not to prove every detail of it. These rules
win over any skill:

- Name the failure a test would catch and who it would hurt. No clear answer, no test; most
  changes need none.
- Spend effort by damage: the essentials for a main task and for a rule that could quietly give a
  wrong answer, nothing for a cosmetic flaw.
- Test what the app does, never how it looks, what it says, or that a library does its own job.
- Add an end-to-end flow only with the developer's yes.

**Required:** before you write, change, fix, debug, review or run any test (anything under `tests/`, a
`*.test.*` file), load the `guidebook-tests` skill first. Do not work from memory.

## Code quality

Universal principles. The skills in "Skills" make them concrete.

**Structure**

- Organize by responsibility. Name files by role or feature, never `utils.ts` / `lib.ts`: put code in
  the file that owns it.
- Make it clear how code is coupled. A folder whose files work together has one entry file, usually
  `index`, where a reader starts: it either wires the other files together or is the main file the
  others support. The app's own entry file only starts and wires.
- When a folder grows, group related files into subfolders named for what they are. Group by meaning,
  not by file kind; a folder with one or two files does not need subfolders.
- Code stays with the one thing that uses it, and moves up when a second one does.
- Create files only when the responsibility exists. No empty placeholders, extra layers, options or
  settings for cases that do not exist yet.
- A fact lives in one place. What can be worked out from it is worked out, never written down again.
- File and folder names are camelCase, never kebab-case, except names a tool fixes and names that
  are also an address.
- One main component per file, a PascalCase named export. Hooks are `useXxx`.
- A type others use lives in the `types.ts` of the folder that owns it; a type only one file uses
  stays in that file. Import types with `import type`.

**Imports**

- At the top. A file with six imports or fewer has one sorted list: no headings, no blank lines, npm
  packages (and `node:`) first, then the rest, each from shortest to longest line.
- Above six, npm packages come first with no heading, then every kind of import under its own heading,
  however few it has, with a blank line between groups. An import never sits under another kind's
  heading. The order: `// Theme`, `// Views`, `// Components` (this folder's own parts), `// Shared`
  (components from elsewhere in the app), `// Grove` (icons included), `// Dependencies` (the app's
  other code), `// Types`.
- Within a group, order from shortest to longest line. Keep side-effect import order when it matters;
  correctness beats sorting.
- Imports from another folder use the app's alias; `./` for files beside it.

**Comments and docs**

- Comment what the code can't say: why it's done this way, a limit, or a consequence. Keep it as short
  as it can be; one line is fine, and often none is needed. Don't describe what the code already shows.
  Plain prose, wrapped at about 100 characters.
- A function gets a doc comment only when its name and types leave something out; the comment says that
  thing. No JSDoc tags except where they do something: in `.mjs` files, `@param`, `@returns` and `@type`
  are the types `tsc` checks.
- A component gets no doc comment. A "why" goes as a short comment beside the line it explains.
- Never put a comment above a type declaration itself; it describes itself. A property inside it gets a
  comment only when that adds what its name and type don't say (a unit, a limit, what `null` means): a
  one-line `/** */` above it, so it shows on hover.
- For a variable or a single line, a short trailing comment beats a block above it. Consecutive
  variables that each need one all use trailing comments.

**Order inside a file**

- A file reads top-down: what it uses, what it offers, then the private details. Related code stays
  together under short headings named for its content. No comment at the top saying what the file is;
  its name does that.
- Imports, types, `// Constants`, what the file offers, then `// Internals`: the small parts and helpers
  only this file needs. Functions a file offers are headed `// Functions` when it also has constants or
  internals; a component needs no heading.
- Component: `interface Props`, then the component. Inside it: `// Data` (the hooks it reads from),
  `// State` (state, refs), `// Derived values`, `// Effects`, `// Handlers`, then the `return` after a
  blank line. Skip a heading with nothing under it, and all of them in a component with only a line or
  two before its `return`.
- Functions inside a component are `handleSomething`; the props they are passed to are `onSomething`.
- Never nest one ternary in another. Use separate conditions, an early `return`, or a small function.
- Same kind of file, same order, so a reader always knows where to look.

**Safety**

- Everything in this repo reaches the visitor or the public. Secrets never go in it, and are never
  printed.
- Text renders as text, never through `dangerouslySetInnerHTML`.
- A script, font or style from someone else's server needs the developer's yes: it sees every visitor.
- What a visitor chooses stays in their own browser.

## Behaviour the code must keep

- The site works from 320 px to 4K and at 200% zoom without scrolling the page sideways, by mouse,
  touch and keyboard alone.
- Text has a contrast of at least 4.5:1, lines that matter 3:1. Colour never carries meaning alone.
- Waiting and failing are always shown in words, with a way to try again. Nothing on the page jumps when
  something loads, ads included.
- Music starts only when someone presses something, and goes on while they move between pages.
- Every page has its own address, title and description, and can be read without running any script.
- Paid content always carries its label.

## Versioning

- `package.json` holds the one version. Never edit it by hand; set it with `pnpm bump <version>`.
- When developing several features, work on a `release/<version>` branch, and bump the version once,
  just before merging it.
- `CHANGELOG.md` lists what changed for visitors, newest first. `pnpm bump` turns `## Unreleased` into
  the version, and the section becomes the GitHub release notes.
- Before the done report, run `pnpm version:check`. If it asks for a new version, then in the done
  report:
  1. Propose a `CHANGELOG.md` line written for visitors, and the next version: **major** for a change
     that breaks links people saved, **minor** for a new feature, **patch** for anything else.
  2. Ask the developer to confirm both.
  3. After a yes, add the line under `## Unreleased` and run `pnpm bump <version>`.
- `pnpm ship` makes the release and puts the site online. Run it, or `pnpm ship:site`, only when the
  developer asks for exactly that; `--dry` only checks.

## Before you finish

- Check every point a change affects (callers, shared types, page titles, the README), and run what
  exists:
  - `pnpm check`: lint, format, types, tests and the build. GitHub runs the same; keep them equal.
  - A visible change: also look at it in the browser, at phone width and wide, by keyboard too. A change
    to the player: listen to a station. Report anything you could not run or look at as unverified.
- Fix the cause of every error, warning, or failing test; never silence it (disable comments, casts,
  skipped tests, empty catches, loosened config).
  - One exception: a cast, or a `@ts-expect-error`, is allowed where TypeScript cannot express something
    the code guarantees. Keep it to one place and comment why it is true.
- Report every finished feature or large task with the `done-report` skill: what was done, what was run,
  and what failed or could not be verified. Never end such work with a free-form summary.
- Offer ownership through the `done-report` buttons when a change carries decisions the developer must
  stand behind: a new system or feature, or anything costly if wrong. Not for routine, contained changes.
- Never touch git state (commits, branches, tags, remotes) unless asked.

## Skills

Skills come from two places: `.claude/skills/` (this repo's own) and plugins installed in Claude (shared
across projects). Look locally first, then in plugins; a plugin skill may be named `plugin:skill`. If a
skill named below exists in neither, say so and name the plugin to install; never improvise its steps
from memory.

- Work in `src/`, `assets/`, `public/` or the HTML page: load the `guidebook-web` skill first, whether you
  add, change, fix or review. Required.
- Work in `scripts/` or `.github/`: load the `guidebook-scripts` skill first. Required.
- Any test work: load the `guidebook-tests` skill first. Required.
- Planning something (a feature, page or new series), before any code: use the `project-planner` skill.
  When a plan exists in `.plans/`, read it before working and keep it current.
- Reporting finished work: use the `done-report` skill.
- Taking ownership of a significant change (see above): use the `code-ownership` skill.
- The developer is about to move to a new chat: use the `thread-save` skill, and offer it yourself when
  the chat has grown very long. The new chat continues with the `thread-resume` skill.
- Reviewing code, usually a finished feature before ownership: use the `review-code` skill. A review of one
  kind only: use `review-safety`, `review-performance` or `review-ux` directly.
- Writing, reviewing, or changing an `AGENTS.md`: use the `review-agents-md` skill. When it has grown
  long: use the `agents-shrinking` skill.
