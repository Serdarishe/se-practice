# Smart Campus Room Availability Checker

A small page that says whether the fictional room A-101 is free for a start time and a duration.
Fictional data only: bookings B1 10:00-11:00 and B2 14:00-15:00. Nothing is saved.

## Run it

Needs Node.js 20 or newer.

```bash
npm ci
npm run dev      # open http://localhost:5173/
```

## Check it

```bash
npm test         # Vitest, all tests
npm run build    # production build into dist/
```

## How it decides

The page takes the current time, a start time ("HH:MM"), a duration in minutes and "room is blocked".
It answers with `isAvailable`, a `reasonCode` and a message. The rules, in order:

1. `invalid_time` - the duration is not a whole number from 1, or the end is after 24:00
2. `past_time` - the start is not after the current time
3. `too_long` - longer than 120 minutes
4. `room_blocked` - the room is blocked
5. `overlap` - it overlaps B1 or B2 (touching is fine)
6. `available`

See `AGENTS.md` for the file layout and the rules for coding agents.
