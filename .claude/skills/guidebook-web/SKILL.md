---
name: guidebook-web
description: The detailed rules and step-by-step playbooks for the site's code in src/, its pictures in public/, and index.html. MUST be loaded before you create, change, extend, rename, move, remove, debug, investigate, explain or review anything there except tests, including any station, game, series, cover, view, route, component, hook, style, page title or the player. Also load it before answering how the audio, the catalogue, the addresses or the search engine tags work, and before fixing any bug a visitor sees. Covers adding a station, a game, a series, a view, a component and a style, and the order inside a component.
---

# Web guidebook

The detailed rules for this site. The short always-on rules stay in `AGENTS.md`; this guidebook has
the rest. Read the section that matches your task, then follow the checklist at the end before you
finish. These rules apply to changing code as much as to adding it. `<names>` are patterns: look in
the code for today's names.

## Which section do I need?

| You are about to...                           | Read                                                  |
| --------------------------------------------- | ----------------------------------------------------- |
| add a page or change an address               | Pages and addresses, then Playbook: add a view        |
| add or change a station, a game or a series   | The catalogue, then Playbook: add a station or a game |
| change how audio plays, fails or is shown     | The player                                            |
| add a dialog                                  | Components, then Playbook: add a dialog               |
| style something                               | Grove, Styles, then Playbook: add a style             |
| add, split or move a component or hook        | Components, Writing a component                       |
| write or reorder the inside of a component    | Writing a component                                   |
| keep something between pages or visits        | Data and state                                        |
| write a text a visitor reads                  | Texts                                                 |
| review any of the above                       | Everything, then the checklist                        |

## Grove

- Icons come from `lucide-react`, the set Grove draws with, passed to Grove's components as a prop.
- Grove supplies the look and the primitives. Use its components, props and tokens; do not rebuild
  them, and do not add CSS-in-JS or another component library. Its layout components come first;
  Tailwind classes are the next way to style (see Styles).
- Never restyle a Grove component in a view. If a screen needs something Grove does not offer, use
  the closest variant and raise the gap with the developer; changes to Grove happen in Grove, not
  here.
- The site's colours are Grove's own palette, never one of our own, except inside a drawn picture.
- What changes the address is a real link, never a button.

## Styles

- **Grove's props first, utility classes second, Sass third.** Lay out and size with Grove's
  components as far as their props go, then with Tailwind classes in the JSX
  (`flex items-center gap-<n> text-<role>`). Reach for Sass only where classes fall short: an exact
  value, a `--color-<role>` or other token, `color-mix()`, hover, focus and other states, a part
  styled from its parent, or a long list of rules that would make the JSX hard to read. One element
  may use both: classes for layout, a BEM class (`<block>__<part>--<modifier>`, its parts nested as
  `&__<part>`) for the rest.
- Only the classes in Grove's built CSS exist (`@valentinvatto/grove/theme.css`); Tailwind isn't
  installed here, so any other class silently does nothing. Check a class is there before using
  it; when it isn't, use Sass.
- Every Sass style the app adds lives in `src/theme/` (compiled by Vite). `theme/index.scss` is
  the only entry; `main.tsx` imports it once, after Grove's CSS. Never add a stylesheet elsewhere:
  Grove's components take no class name, so the app's styles are global.
- `index.scss` `@use`s the partials in this order, so later rules win a tie: `base/` (the page
  itself), `layout/` (one per `components/layout/` part), `components/` (one per shared component),
  `views/` (one per view, for what only that view styles). Name a partial after the file or folder
  that owns it (`_<name>.scss` for `components/<name>`). A style two views share
  stays in the partial of the view that owns it, with a comment naming the other. Create a partial
  only when it has rules.
- A short comment above each block says what it is for and where it shows.
- Grove's colours and sizes are its own variables (`--color-<role>`, `--radius-<role>`): other names
  don't exist in its built CSS and silently do nothing. A variable the app needs for itself is
  defined in the partial that uses it, with a name that says what it is for. Mix colours with CSS
  `color-mix()`, never a Sass colour function: Grove's values are only known at run time.
- Sizes are in `rem`. Show or hide by screen size with CSS, not in code. Give pictures their size up
  front, so nothing jumps.
- No inline `style` except a value computed at run time (a progress width).

## Components

Every visual piece lives in a `components/` folder, shared (`src/components/`) or a view's own:

```text
views/<view>/components/
  <region>/                               a region with parts is a folder
    index.tsx
    components/<part>.tsx                 a part lives inside its owner
  dialogs/                                the second dialog creates the kind folder
    <action><Thing>Dialog.tsx
  <region>.tsx                            one file until it has parts of its own
```

- Every folder starts at its `index.tsx`. Its `components/` holds only what that folder uses, and
  the same again one level down; a piece used from outside the folder is not one of them.
- Kind folders are a closed list: `layout/` (shared only) and `dialogs/`; group anything else by
  meaning. A lone dialog stays flat in `components/`.
- A part two regions need moves up one level. Past about six entries, group by meaning.
- Name a view component for what it is about, then what it is (`<thing>Card`,
  `<action><Thing>Dialog`). Never a bare `card.tsx`. A region a view has only one of may use a bare
  name, and so may `layout/` and the generic building blocks in `src/components/`.
- Everything else starts in its view; move it to `src/components/` when a second view needs it.
- **One main component per file.** A small part that only it uses stays in the same file, under
  `// Internals`: at most 40 lines, with no state or effects of its own, and at most two per file.
  Anything more gets its own file.

  A file in the same folder may use such a part too: export it. Once something outside the folder
  needs it, move it to its own file, where both can reach it.

- The main component is a PascalCase named export (`export function <Thing>Card`) in a camelCase
  file (`<thing>Card.tsx`).
- Logic shared by components, or that works on the DOM directly (scroll, focus, measuring), goes in
  a `useXxx.ts` hook. A few lines used by one component stay in that component.

## Data and state

- Client state stays in the component that owns it.
- State that outlives a page lives in its own thing in `libs/`, and components reach it only through
  its hook.
- State that many parts of one view share may live in a React context, in a `context.ts` beside
  its owner. Keep the value stable (`useMemo`).
- A view's context is private to its owner. Shared components take props and never read it.
- What the browser remembers goes through the one storage helper in `libs/`, which checks what it
  reads: it may be old, edited or refused. Nothing a visitor chooses leaves their browser.
- What can be worked out is worked out, never stored a second time.

## Writing a component

The order in `AGENTS.md` always holds (imports, `// Constants`, what the file offers,
`// Internals`; `interface Props`, then the component with `// Data`, `// State`,
`// Derived values`, `// Effects`, `// Handlers`, `return`). On top of it:

- A component gets no doc comment. A "why" goes as a short comment beside the line it explains.
  Props follow the same rule as any type. Internals are helpers that use no hooks.
- A page reads like a table of contents: its data at the top, then its parts in the order they
  appear on screen. Details (an empty state, a grid of cards) go in its components.
- Group related lines, with a blank line between groups and a short heading where a group's
  purpose isn't obvious; more than about four lines in a row usually means two groups. JSX never
  sits among the values: it goes in the `return` or in a component.
- Functions inside a component are `handleSomething`; the props they are passed to are
  `onSomething`.
- No question inside a question: never nest `a ? b : c ? d : e`. Use separate conditions, an
  early `return`, or a small function.
- A file in `libs/` heads the functions it offers with `// Functions` when it also has constants or
  internals.

## The catalogue

- One file names every series, game and station. Everything else is worked out from it: lists,
  order, filters, links, counts. If adding a station means changing code in a second file, that
  second file is wrong.
- It holds only what cannot be worked out.
- An id is lowercase words with dashes, because it is also the name of a picture's file or folder. A
  station's id is unique only within its game; outside it, use its key.
- A picture is found by its ids, so nothing imports one by hand.
- Audio comes only from archive.org, by the collection's address and the file's name. Never put
  audio in this repo.

## The player

- One audio element, above the pages, so changing page never stops the music. Never create another
  one.
- Components read the player through its hook and never touch the audio element.
- The status follows the browser's own events, not guesses, and is always shown in words.
- Nothing is fetched from archive.org before someone presses play.
- Something that is playing can always be paused, also while it waits for the connection.
- A quick second press replaces the first. A refusal caused by that is normal and never shown as an
  error.
- Live means the position comes from the clock, the same for everyone. Only the visitor turns it on,
  and moving around a recording turns it off.
- What plays next comes from the list the station was started in. Looking at another list changes
  nothing until a station is started from it.
- The homepage's address holds the station in the player and nothing else. What can be worked out
  from it, as its game, is worked out.
- Phones keep their own volume: some ignore the one a page sets.

## Pages and addresses

- The site is one HTML page that the browser draws every view in. The host answers every address
  with it, as long as no `404.html` exists.
- A view has a route, a tab title and a line in the sitemap. An address missing from one is a bug.
- `index.html` has what search engines and link previews read, for the whole site. They don't all
  run scripts, so it is written there by hand. Its description is under about 160 characters.
- Every station is on the homepage, and filtering happens in place: a game or a series never gets a
  page of its own.
- One `h1` per page, and headings in order.

## Behaviour the site must keep

- It works from 320 px to 4K and at 200% zoom without scrolling sideways, by mouse, touch and
  keyboard alone.
- Text has a contrast of at least 4.5:1, lines that matter 3:1. Colour never carries meaning alone.
- Waiting and failing are always shown in words, with a way to try again. Nothing jumps when
  something loads.
- Paid content always carries its label.

## Texts

- Write as one fan to another: plain words, short sentences, a wink where it fits. No "we are
  committed to", no "users", no exclamation marks in a row.
- Say what happened and what to do about it. Never show a technical error.
- Be straight about the project: not affiliated with the makers of the games, hosts no audio,
  charges nothing. Say it where it matters, once, not on every screen.
- Spell a game's or a station's name as its makers do.

## Playbook: add a view

Follow the folder layout in `AGENTS.md`. In this order:

1. **The view folder.** `views/<view>/index.tsx` exports `<Name>View`. It reads like a table of
   contents: `// Data` (the hooks it reads), then its regions in screen order, each in
   `components/`.
2. **The route.** Add it to the route list. No UI or logic there.
3. **The tab title and the sitemap.** Add its address to both.
4. **The way there.** A link where someone would look for it.
5. **Styles** follow Playbook: add a style.
6. **Tests** per the `guidebook-tests` skill, which says what a view deserves.
7. **Build, and open its address directly,** not only from a link.

## Playbook: add a station, a game or a series

1. Find the recording on archive.org and copy its exact file name, with its extension.
2. Add it to the catalogue, in its game. A new game or series goes where it should appear.
3. Add its pictures under `public/`, named after the ids, in the same place and shape as the others
   of their kind: a cover for a station, a logo and a background for a game.
4. A new game or series: check that the homepage's headline and the HTML page's title and
   description still fit.
5. Play it. A wrong file name shows only when the station is asked for.

## Playbook: add a dialog

1. Name it `<action><Thing>Dialog.tsx`. One view uses it: the view's `components/` (in `dialogs/`
   once there are two). Two views: `src/components/dialogs/`.
2. The part that opens it owns whether it is open, and passes `isOpen` and `onOpenChange`.
3. Say in the dialog itself what worked or failed, and how to go on.

## Playbook: add a style

1. Try Grove's props, then Tailwind classes, and check each class exists in Grove's built CSS.
2. Sass only for what classes can't say. Put it in the partial of the file that owns it
   (`theme/components/_<name>.scss`, `theme/views/_<view>.scss`, ...); create the partial only
   when it has rules, and `@use` it in `theme/index.scss` in its group.
3. Grove's variables (or one the partial defines) and `color-mix()`; a short comment above each
   block says what it is for and where it shows.

## Checklist before you finish

- [ ] A station, game or series is named only in the catalogue.
- [ ] One audio element; it keeps playing while changing page; nothing loads before a press.
- [ ] Every address has its route, its tab title and its line in the sitemap.
- [ ] Grove components used as they are; every class exists in Grove's built CSS; Sass only in
      `src/theme/`, with Grove's variables; no inline `style` but run-time values.
- [ ] One main component per file; internals within the limits; names follow
      `<about><what>` in camelCase files with PascalCase exports.
- [ ] The inside of each component follows the order; no nested ternaries; `handleX` / `onX`.
- [ ] Comments say what the code can't: why, a limit, or a consequence; as short as they can be,
      often none (`AGENTS.md`).
- [ ] Six imports or fewer are one sorted list, npm first; above six, every kind under its own
      heading (`AGENTS.md`).
- [ ] Looked at from 320 px to 4K and at 200% zoom, and used by keyboard alone; waiting, paused and
      failed are shown in words.
- [ ] Texts sound like a fan, not a company.
- [ ] Callers of anything you changed were checked, and tests the change made wrong updated.
- [ ] Tests follow the `guidebook-tests` skill.
