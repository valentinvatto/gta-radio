---
name: guidebook-scripts
description: How to write and change the repo's own commands in scripts/ (building, versions, releasing, putting the site online) and the GitHub workflows in .github/. MUST be loaded before you create, change, fix, debug, explain or review anything under scripts/ or .github/, the scripts in package.json, or the way the site is built, versioned, released or hosted. Also load it before answering how dist/ and the dist branch are made, how Cloudflare Pages gets the site, or why a build or a release fails.
---

# Scripts guidebook

The commands in `scripts/` are plain Node (`.mjs`) with JSDoc types that `tsc` checks. They follow the
root `AGENTS.md` for imports, headings and comments. Read a sibling command first and copy its shape.

## Layout

- One folder per command, `scripts/<command>/`. Its `index.mjs` holds the main code: it reads the
  arguments, moves to the repo root, runs the stages from top to bottom, and is the one place that
  catches an error, prints it and exits non-zero.
- `steps/` holds stages that run in a fixed order; `parts/` holds helpers with no order. Create a folder
  only when it is needed. What two commands use is in `scripts/shared/`.
- Settings that a copy of the command in another repo would change sit in one `config.mjs`.
- Types shared by modules are `@typedef`s imported from the folder's `types.ts`.
- People and workflows run a command by its name in `package.json`, never by its file.

## Code

- Functions are plain, take what they use as arguments, and carry the full verb and noun. No
  module-level state except constants.
- Every function has `@param` and `@returns` types. A `@type` cast is for a value TypeScript cannot know
  (a parsed JSON file), once, where it enters.
- No `try/catch` except to translate or recover from one specific error.
- Run other programs with an argument list (`execFileSync('<program>', [...])`), never a command
  string built from a branch name or other input.
- An error says what is wrong and what to do about it. Never print a token, and never write one to a file.
- Use what Node does itself before adding a dependency. Commands run on Windows, macOS and Linux.

## What the build promises

- `dist/` is the whole site: plain files any static host can serve, with nothing left to build or install.
- It is one HTML page that the browser draws every view with. Never add a `404.html`: without it, Cloudflare Pages
  answers every address with that page, so every view opens directly from its own.
- Files whose name carries a hash may be cached for good, and pictures for a day. Everything else is checked on
  every visit.
- Cloudflare Pages takes at most 25 MiB per file and 20,000 files on the free plan.

## A command that changes something outside the repo

A remote, a release: do every check, and every step that can fail without leaving anything behind,
before the first change that cannot be undone. Offer `--dry`, which prints what would happen and changes
nothing outside the repo. Such a command never pushes source branches, and never force-pushes.

## Releasing

- The version, its changelog section, the tag and the GitHub release carry the same number.
- A release happens on the maintainer's PC: check, build, release, then push the built site.
- The `dist` branch holds only built files, and only the commands write to it. Each release is one commit on
  top of the last, so going back is possible. Cloudflare Pages serves that branch and builds nothing.
- Once the release exists, a failure says how to finish, instead of looking like a failed release.
- A released version is never replaced; a mistake is fixed by the next one.

## Workflows

- A workflow runs the commands a person runs. Logic lives in `scripts/`.
- Each job gets only the permissions it needs, and GitHub's own token rather than a new secret.
- Text from a pull request (a title, a branch name) is untrusted: never put it into a command line.
- Actions are pinned to a commit, and installs use the frozen lockfile.

## Checklist before you finish

- [ ] `index.mjs` is the only place that catches, prints and sets the exit code.
- [ ] Other programs run with argument lists; no token is printed or written.
- [ ] A command that changes something outside the repo checks everything first and has `--dry`.
- [ ] A build change was proven on the built files, not only in development.
- [ ] `pnpm check` and the workflows still run the same checks.
- [ ] A new or changed command is in the README's table.
- [ ] `pnpm check` passes.
