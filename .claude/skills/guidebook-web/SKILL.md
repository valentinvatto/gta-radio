---
name: guidebook-web
description: The detailed rules and step-by-step playbooks for the site's code in src/, its pictures in assets/ and public/, and index.html. MUST be loaded before you create, change, extend, rename, move, remove, debug, investigate, explain or review anything there except tests, including any station, game, series, cover, view, route, component, hook, style, page title or the player. Also load it before answering how the audio, the catalogue, the addresses, the prerendered pages or the search engine tags work, and before fixing any bug a visitor sees. Covers adding a station, a game, a series, a view, a component and a style, and the order inside a component.
---

# Web guidebook

The detailed rules for the site. The short always-on rules stay in `AGENTS.md`; this guidebook has the
rest. Read the section that matches your task, then follow the checklist at the end before you finish.
These rules apply to changing code as much as to adding it.

## Which section do I need?

| You are about to...                          | Read                                                  |
| -------------------------------------------- | ----------------------------------------------------- |
| add or change a station, a game or a series  | The catalogue, then Playbook: add a station or a game |
| change how audio plays, fails or is shown    | The player                                            |
| add a page or change an address              | Pages and search engines, then Playbook: add a view   |
| add, split or move a component or hook       | Components, Writing a component                       |
| style something                              | Grove, Styles                                         |
| write a text a visitor reads                 | Texts                                                 |
| review any of the above                      | Everything, then the checklist                        |

## The catalogue

- The catalogue's entry file is the one place that names a series, a game or a station. Everything else
  is worked out from it: the homepage's list, its order and its filter, download links, counts. If adding a
  station means touching a second file, that second file is wrong.
- It holds only what cannot be worked out. A station's length, for example, comes from the recording.
- An id is also a cover's file or folder name: lowercase words with dashes.
- A station's id is unique only within its game; two games can share a station's name. Outside its game, use
  its key.
- A cover is found by its path, so nothing imports one by hand. A station without a cover gets the plain
  one and still plays.
- Audio comes only from archive.org, by the address of the collection and the file's name. Never put audio
  in this repo.

## The player

- There is one audio element, above the pages, so changing page never stops the music. Never create
  another one.
- Live is on until the visitor turns it off, and the browser remembers it. On: the position comes from the clock,
  the station goes round for ever, and playing after a pause tunes in again. Off: a station plays like a
  recording, from its start, and at its end the next one follows, unless loop is on.
- What follows comes from the list the station was started in: a game, the favorites or everything. It goes
  round in that list, and the previous and next buttons use it too. Changing the filter changes nothing until
  a station is started from the new list.
- A shared link opens with its station waiting in the player and the station's game picked on the homepage, as
  if it was started from there.
- Moving around a recording turns live off. Only the visitor turns it back on.
- Components read the player through its hook and never touch the audio element.
- The status follows the browser's own events, not guesses. Every status is shown in words: archive.org can
  take several seconds to answer.
- While a station starts, its play button only spins: there is nothing to pause yet. A wait in the middle of a
  station can always be paused.
- Nothing is fetched from archive.org before someone presses play.
- A quick second press replaces the first. A refusal caused by that is normal and never shown as an error.
- Phones keep their own volume: some ignore the one a page sets.

## Pages and search engines

- The build runs the app once per page and writes the result as a finished HTML file. So rendering never
  uses `window`, `document`, storage or the clock; effects and handlers may.
- A page that needs the visitor's own choices first shows what everyone sees, then fills them in.
- The route says which view an address shows; the list of pages says its title and description. An address
  in only one of the two is a bug.
- A title starts with what people search for and ends with the site's name. A description says what is on
  the page in one or two sentences, under about 160 characters. No two pages share either.
- The homepage is the hub: every station is on it, in one list ordered by game and then by name. Filtering happens
  in place; a game or a series never gets a page of its own. The browser remembers what was picked; a search looks
  everywhere and leaves that choice alone.
- One `h1` per page, and headings in order. What changes the address is a link, never a button.
- The site's own address is written once, beside its name.

## Grove

- Grove supplies the look and the parts: layout, text, buttons, tabs, cards, dialogs, navigation. Use its
  components and props; do not rebuild them or reach into their insides with CSS.
- If a screen needs something Grove does not offer, use the closest variant and raise the gap with the
  developer. Changes to Grove happen in Grove, not here.
- The site's colours are Grove's own palette, never one of our own. Every colour comes from a palette role,
  except inside a drawn picture.
- Where a Grove component needs to change pages, the router gives it the way to do so; links stay real
  links.

## Styles

- Grove's props first. Plain CSS only for what belongs to this site alone: the page's width, how it grows
  on a 4K screen, its columns, the player's place.
- All of it lives in `src/theme/`, with one entry that the app loads once, after Grove's stylesheet. Split
  it by what it styles when it outgrows one file.
- A short comment above each block says what it is for and where it shows.
- Sizes are in `rem`. Show or hide by screen size with CSS, not in code: the finished HTML is the same for
  every screen.
- Give pictures and ads their size up front, so nothing jumps when they arrive.
- No inline `style` except a value computed at run time.

## Components

```text
views/<view>/
  index.tsx                 the view: what a route shows
  components/<part>.tsx     a part lives inside its owner
components/
  layout/                   the frame around every page
  <thing>.tsx               used by two views or more
```

- A thing is one file until it has parts of its own; then it becomes a folder with the same name, starting
  at its `index`. Imports do not change.
- Everything starts in its view, and moves up when a second view needs it.
- Name a component for what it is about, then what it is (`stationCard`). Never a bare `card`.
- **One main component per file.** A small part that only it uses stays in the same file, under
  `// Internals`: at most 40 lines, with no state or effects of its own, and at most two per file.
- Logic shared by components, or that works with the browser directly, goes in a `useXxx` hook. A few lines
  used by one component stay in it.

## Writing a component

The order in `AGENTS.md` always holds. On top of it:

- A view reads like a table of contents: its data, then its parts in the order they appear on screen.
- Group related lines, with a blank line between groups. JSX never sits among the values: it goes in the
  `return` or in a component.
- State stays in the component that owns it.
- A context is private to the folder that owns it, behind a hook.

## Texts

- Write as one fan to another: plain words, short sentences, a wink where it fits. No "we are committed
  to", no "users", no exclamation marks in a row.
- Say what happened and what to do about it. Never show a technical error.
- Be straight about the project: not affiliated with the makers of the games, hosts no
  audio, charges nothing. Say it where it matters, once,
  not on every screen.
- Spell a game's or a station's name as its makers do.

## Playbook: add a station or a game

1. Find the file on archive.org and copy its exact name, with its extension.
2. Add the station to its game in the catalogue; the site sorts stations by name. For a new game, add the game with
   its collection, where it should appear, and add its logo and background, named after its id, in `assets/games`; for a new series, add the series.
3. Add its cover: square, named after its id, in its game's folder under the covers.
4. A new game or series: check that the homepage's title, description and headline still fit.
5. Play it. A wrong file name shows only when the station is asked for.

## Playbook: add a view

1. **The view.** A folder in `views/` whose `index` exports `<Name>View`.
2. **The route.** Add it to the routes in `app.tsx`. No layout or logic there.
3. **The page.** Add its address, title and description to the list of pages; the sitemap follows.
4. **The way there.** A link in the navigation, the footer or where someone would look for it.
5. **Build, and read the written HTML file:** the text must be in it.

## Checklist before you finish

- [ ] A station, game or series is named only in the catalogue, and shown only on the homepage and the downloads.
- [ ] One audio element; it keeps playing while changing page; nothing loads before a press.
- [ ] Loading, playing, paused and failed are each shown in words.
- [ ] Every address has its route, title and description, and its text is in the built HTML.
- [ ] Grove components used as they are; CSS only in `src/theme/`; colours from the palette.
- [ ] Looked at from 320 px to 4K and at 200% zoom, and used by keyboard alone; the player never covers what has
      the focus.
- [ ] One main component per file; the inside of each follows the order; no nested ternaries.
- [ ] Comments say what the code can't, as short as they can be, often none.
- [ ] Texts sound like a fan, not a company.
- [ ] Tests follow the `guidebook-tests` skill, and `pnpm check` passes.
