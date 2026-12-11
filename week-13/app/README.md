# Smart Campus Room Availability Checker

A small page that says if Room A-101 (fictional) is free for a start time and a duration.
Plain JavaScript with Vite. Tests use Vitest.

## Setup

You need Node.js 18 or newer. From this folder (`week-13/app`):

```
npm install
```

## Run the tests

```
npm test
```

(`npm test` runs `vitest run`.)

## Run the page

```
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Files

- `src/booking.js` - the booking rules (the decision)
- `src/validation.js` - input checks (rule 1, `invalid_time`)
- `src/availability.js` - the fixed data (B1, B2) and the result with reason code and message
- `src/main.js` + `index.html` - the page
- `src/*.test.js` - the tests

Fictional data only. No `.env`, no keys, no backend.
