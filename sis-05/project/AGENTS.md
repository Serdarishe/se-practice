# AGENTS.md - Smart Campus Room Availability Checker

Instructions for any coding agent (and any person) working in this folder. Read this file before
you change anything, and follow it over your general habits.

## Purpose

A small plain JavaScript page that tells a student whether the fictional room A-101 is free for a
start time and a duration. It only answers: it never saves a booking. All data is made up: never add
real room names, timetables, people or KBTU portal data.

## Architecture

| File | What it does |
| --- | --- |
| `index.html` | the page: the form (current time, start, duration, blocked) and the result box |
| `src/main.js` | UI only: fills "Current time" from the clock on load, reads the form, calls `checkAvailability`, shows the result with `textContent` |
| `src/availability.js` | `checkAvailability()`: the fixed data (A-101, bookings B1 10:00-11:00, B2 14:00-15:00) and the output `{ isAvailable, reasonCode, message }` |
| `src/validation.js` | `validateRequest()`: "HH:MM" and duration to minutes, rule 1 `invalid_time` |
| `src/booking.js` | `checkBooking()` / `availabilityReason()` / `canBook()`: rules 2-6 in order, the only place they are written |
| `src/explain.js` | the Week 11 explanation module with a mock adapter; not used by the page now, only by its tests |
| `src/*.test.js` | Vitest tests, next to the file they test |

Reason codes, in this order: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`.

## Setup

Node.js 20 or newer.

```bash
npm ci          # installs exactly what package-lock.json says
npm run dev     # the page at http://localhost:5173/
```

## Safe commands

These are the only commands you may run without asking:

| Command | What it does |
| --- | --- |
| `npm ci` | install from the lockfile |
| `npm test` | all Vitest tests once (`vitest run`) |
| `npx vitest run src/availability.test.js` | one test file |
| `npm run build` | production build into `dist/` (do not commit it) |
| `npm run dev` | local dev server, localhost only |
| `npm audit` | read-only dependency report |
| `git status`, `git diff` | see what changed |

There is no lint script yet. Do not add one without asking (it is a dependency change).

## Coding conventions

- Plain JavaScript ES modules, no framework, no TypeScript.
- Booking rules stay pure (no DOM, no clock, no network) and never change their input.
- `main.js` has no rules; text goes on the page only with `textContent`, never `innerHTML`.
- Keep the field names and the six reason codes spelled exactly as above.
- Small functions with a short comment that says the input and the output.

## Test expectations

- `npm test` must pass, all tests, before a change is called done. Paste the real output.
- A changed rule needs a test that fails before the change and passes after it.
- Never edit an existing expected value to make a test pass; ask instead.
- A bug fix for a risk gets a test whose name starts with the risk ID, e.g. `test('R1 ...')`.

## Forbidden actions

- **Never commit secrets**: no API keys, tokens, passwords or `.env` files, not even fake-looking ones.
- **Never deploy to production**: no Netlify, Vercel, GitHub Pages, `--prod` or publish. A human decides releases.
- **Never run destructive commands**: no `rm -rf`, `git reset --hard`, `git push --force`, `git clean`, deleting branches or history.
- **Never change dependencies without review**: no `npm install <pkg>`, `npm update`, `npm audit fix` or edits to `package.json` / `package-lock.json` unless a human approved it first.
- Do not commit `node_modules/`, `dist/` or `.env`: they are in `.gitignore`, never force them in with `git add -f`.
- Do not merge or approve your own pull request: a human reviews every change before merge.
