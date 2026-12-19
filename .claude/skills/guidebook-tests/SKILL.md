---
name: guidebook-tests
description: How to decide what deserves a test and how to write it. MUST be loaded before you write, change, fix, debug, review or run any test, or touch any file under tests/ or a *.test.* file. Also load it when deciding what tests a change needs, and when a test fails.
---

# Testing guidebook

Tests exist so the application can be changed with confidence. A test that does not add
confidence adds cost: it must be read, run and repaired for as long as it lives.

`AGENTS.md` sets how much to test, and wins if the two ever disagree. This guidebook
explains how to apply that and how to write tests worth keeping. Tests run in Vitest,
without a browser, in `tests/unit/`, which mirrors `src/`.

## Principles

1. **Test behavior, not implementation.** A test describes what the application does for the
   people who use it. Rewriting the code behind it should not break the test.
2. **Let damage set the effort.** The harder a failure is to notice or undo, the more it
   deserves a test.
3. **Prove it once, at the lowest level that can.** The same check at two levels doubles the
   upkeep, not the confidence.
4. **Prefer the real thing.** Replace only what is outside our control. A test against a
   stand-in proves that the stand-in works.
5. **A test is trusted or removed.** One that fails at random teaches everyone to ignore
   failures.

## What deserves a test

| If it breaks                                       | Test                                        |
| -------------------------------------------------- | ------------------------------------------- |
| Someone cannot complete a main task                | That it works, and the likely ways it fails |
| A rule or calculation gives a wrong answer         | Its real cases and its boundaries           |
| Something looks or reads differently               | Nothing                                     |

Not worth testing:

- Wording, labels, icons, order and layout, unless that is the feature itself.
- What a framework, library or design system already guarantees.
- Default settings, log wording and generated documentation.
- Code so simple that the test would only repeat it.

A bug fix deserves a test when the bug could return unnoticed.

## Writing a test

- Name it after the behavior, so that a failure explains itself.
- Make it read as a story: the situation, the action, the result. A short comment introduces
  each step.
- Cover one behavior per test, and check only what that behavior promises.
- Let each test create what it needs. It never relies on another test, or on the order they run.
- Control time, randomness and anything else that changes between runs. Wait for a result,
  never for a duration.
- Expected values come from the requirement or an independent source, never from copying what
  the code returned.

## Choosing the level

### Unit

For logic that decides, calculates or interprets. Give it inputs and check the answer. Code that
only formats text for the screen does not need one.

### Component

Rarely needed. Agree on it with the developer first.

### End to end

- One flow per main task, followed the way a person would. Check the outcome, not every screen
  passed on the way.
- Find elements as a person would, by their role and name, never by their styling or position.
- These are the slowest tests and the easiest to break. Add one only with the developer's
  agreement.

## Safety

- Tests never call archive.org or any other outside service. Whether a station's file is really there is
  checked by playing it, not by a test.
- A stand-in is passed in through the code's normal inputs.

## Keeping the suite healthy

- **When a test fails, find out why before changing anything.** If the application is wrong, fix
  the application. If the behavior changed on purpose, update the test. If only wording or
  layout changed, loosen or remove the check.
- **Never silence a failure** by skipping the test, weakening it without a reason, or hiding the
  error.
- **Existing tests are not a model for how much to test.** Judge each new one by this guidebook,
  not by its neighbors.
- **Point out tests that no longer earn their place.** The developer decides what is removed.
- **Report every test you add,** with the failure it catches.
