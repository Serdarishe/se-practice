# Week 12 — Lab report

**Name:** Serdar Dundar (24B031016)
**Group:** CSCI-2208
**Date:** 2026-12-02

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | d238ea0 (`week-12: baseline frozen`) |
| Code-based stack (language, framework, test runner) | plain JavaScript (ES modules), Vite 6 for the page, Vitest 3.2.7 for the tests; no framework |
| Low-code builder | Google Sheets (free Google account): one sheet with input cells, a data-validation drop-down and formulas |
| Assistant (tool) | Claude Code - a subagent with file access, started from my Claude session |
| Its exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Where the code build ran (Bolt.new / my computer / Codespace) | Claude cloud session (Linux, Node 22), Vite dev server; the same `npm` commands work on my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | d238ea0 - the Week 11 project as it was, nothing changed |
| The availability function (file and name) | `app/src/booking.js`: `checkBooking(input)` (the rules), `availabilityReason(request)` (the six codes) and `canBook(input)` |
| The booking data the page holds now | three sample rooms in `src/main.js`: A101 with 10:00-11:00; B204 with 09:00-10:00 and 13:00-14:00; C310 blocked, no bookings. No B2 14:00-15:00 yet; the page takes a start and an END, not a duration |
| The behaviour I expect, in one sentence | For A101, now 09:00, 11:00-12:00 the page says Available, and for 10:30-11:30 it says Unavailable because it overlaps 10:00-11:00 (AC4). |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ npx vitest run   (in week-12/app)
 RUN  v3.2.7 /home/claude/se-practice/week-12/app

 ✓ src/explain.test.js (11 tests) 111ms
 ✓ src/booking.test.js (26 tests) 8ms

 Test Files  2 passed (2)
      Tests  37 passed (37)
   Start at  15:11:38
   Duration  566ms (transform 56ms, setup 0ms, collect 68ms, tests 119ms, environment 0ms, prepare 111ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

The Week 11 page before any change: room A101 - Lecture Hall, current time 09:00, start 11:00 and end 12:00, the green "Available - No conflicts. Nothing has been saved" status, the existing booking 10:00 - 11:00, and the Explain availability button from Week 11.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a start time and a duration for Room A-101 and see Available or Unavailable with a clear reason, so that I know whether I can request the room before I go there.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` and `now` time inputs; rule 2 `past_time` (start <= now) in `availability.js`; message "Choose a start time later than now." | cells Start and Now; the `reasonCode` formula returns `past_time` when start minutes <= now minutes; message cell shows "Choose a start time later than now." |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` number input; `validation.js` rejects a non-whole, empty or <= 0 duration or an end after 24:00 as `invalid_time`; rule 3 `too_long` (> 120) | Duration cell; the formula returns `invalid_time` for a non-number, non-whole, <= 0 or past-24:00 duration and `too_long` for > 120 |
| SC3 | Overlapping bookings are unavailable. | rule 5 `overlap`: `start < b.end && end > b.start` against B1 and B2; message names the booking, e.g. "Overlaps the booking 10:00-11:00." | Bookings sheet with B1 and B2; `SUMPRODUCT((start < end_i) * (end > start_i)) > 0` gives `overlap` |
| SC4 | Blocked room is unavailable. | "Room is blocked" checkbox → `roomBlocked`; rule 4 `room_blocked`; message "Room A-101 is blocked." | roomBlocked drop-down yes / no; the formula returns `room_blocked` for yes |
| SC5 | Display a clear decision without changing existing bookings. | a status line Available / Unavailable, the `reasonCode` and the message shown as three separate lines; the rule only reads `bookings`, the list under the form stays B1 and B2 | output cells isAvailable, reasonCode, message; formulas only read the Bookings sheet, they never write to it |
| SC6 | Invalid input receives understandable feedback. | every invalid input gets a sentence from the message table, not an error or NaN; text is set with `textContent` | the message cell shows one sentence per code; an empty or text duration gives the `invalid_time` sentence, not an error |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time HH:MM, the same day | `<input type="time" id="start">` | cell "Start" (time format HH:MM) |
| `durationMinutes` | a whole number of minutes; 1-120 is valid | `<input type="number" id="duration" step="1">` | cell "Duration (min)" (number) |
| `roomBlocked` | yes / no | checkbox "Room is blocked" (checked = yes) | cell "Room blocked" with a drop-down yes / no (data validation) |
| `now` | time HH:MM, 09:00 in the tests | `<input type="time" id="now" value="09:00">` | cell "Now" (time, typed 09:00) |
| `bookings` | the fixed list B1 10:00-11:00, B2 14:00-15:00; never changed by a check | `BOOKINGS` constant in `src/availability.js`, shown as a list under the form | sheet "Bookings": two rows B1 and B2 (start, end) |
| `isAvailable` | true / false | status line "Available" (green) / "Unavailable" (red) plus `isAvailable: true/false` | cell "isAvailable" = TRUE / FALSE (formula) |
| `reasonCode` | one of available, invalid_time, past_time, too_long, room_blocked, overlap | a line `reasonCode: overlap` under the status | cell "reasonCode" (formula) |
| `message` | one clear sentence for the student | the sentence under the reason code | cell "message" (SWITCH formula on the reason code) |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/validation.js` - `validateRequest()` (with `parseTime`, `parseDuration`, `parseRoomBlocked`) | turns "HH:MM" and the duration into minutes and gives `invalid_time` with its own message when the duration is not a whole number, is 0 or less, or the end is after 24:00 (rule 1). No DOM code. |
| Availability calculation | `src/availability.js` - `checkAvailability()` (uses `availabilityReason()` from `src/booking.js`) | holds Room A-101 and the frozen B1 10:00-11:00 and B2 14:00-15:00, runs validation first, then rules 2-6 in order, and returns `{ isAvailable, reasonCode, message }`. It works on a new list and never changes the bookings. |
| UI display | `src/main.js` and `index.html` | the form (current time, start, duration, blocked checkbox) and the result box: Available / Unavailable, the message and the three raw fields. No rules here, all text set with `textContent`. |

### 4.2 How to run it

```text
cd week-12/app
npm install
npx vitest run      # or: npm test  -> 3 files, 52 tests
npm run dev         # Vite page, open the printed localhost link
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
[Context. Project root: /home/claude/se-practice/week-12/app (plain JavaScript ES modules + Vite page + Vitest). Read its AGENTS.md first. Run tests only with `npm test` there. Do not commit, do not touch anything outside week-12/app, no new dependencies. The existing 37 tests (src/booking.test.js, src/explain.test.js) must stay unchanged and green; keep canBook/checkBooking/availabilityReason as they are.

The contract (course README section 3):
- Fixed data: Room A-101 (fictional). Bookings B1 10:00-11:00 and B2 14:00-15:00, same day. Current time is an input (09:00 in the tests). blocked = no unless stated.
- Inputs: start "HH:MM" (same day), durationMinutes (a whole number of minutes), roomBlocked (yes/no), now "HH:MM", bookings (the fixed list, never changed by a check). Outputs: isAvailable (true/false), reasonCode, message (a clear sentence). Keep the field names and codes spelled exactly like this.
- Rules in this order (end = start + duration): 1 invalid_time - the duration is not a whole number, or is 0 or less, or the end is after 24:00; 2 past_time - start is not after now; 3 too_long - duration more than 120 minutes; 4 room_blocked; 5 overlap - start < booking.end and end > booking.start (touching does not overlap); 6 available. Example messages: "Enter a duration from 1 to 120 minutes." / "Choose a start time later than now." / "A booking can last at most 120 minutes." / "Room A-101 is blocked." / "Overlaps the booking 10:00-11:00." / "Room A-101 is available 11:30-12:30."
- SC1 Start time must be in the future. SC2 Duration must be greater than zero and at most 120 minutes. SC3 Overlapping bookings are unavailable. SC4 Blocked room is unavailable. SC5 Display a clear decision without changing existing bookings. SC6 Invalid input receives understandable feedback.
- The page must take a start and a duration (not an end), hold B1 and B2, and show isAvailable, the reasonCode and the message. Keep validation, the availability calculation and the UI display in three separate files you can point at: src/validation.js, src/availability.js, and the page code (src/main.js / index.html). Usable at desktop and phone width. The Week 11 Explain availability feature may stay or be removed, your call, but say which.
- Tests: add tests T1-T8 (title starts with the ID) for: T1 11:30+60 available; T2 10:30+60 overlap; T3 11:30+60 blocked room_blocked; T4 11:30+0 invalid_time; T5 11:30+121 too_long; T6 08:00+30 past_time; T7 13:00+60 available (touches B2); T8 after T1-T7 the bookings are still exactly B1 and B2.]

Act as a software engineering assistant. Implement the Smart Campus availability contract in my Smart Campus project in week-12/app (plain JavaScript ES modules, a Vite page and Vitest tests). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
  ## Done: the Week 12 contract is built in week-12/app

I didn't commit anything or change anything outside week-12/app. I added no dependencies. `booking.js`, `booking.test.js`, `explain.js` and `explain.test.js` are unchanged.

  ### Files
**New:**
- `/home/claude/se-practice/week-12/app/src/validation.js` - **validation.** It reads "HH:MM" text and the duration and turns them into minutes. It holds rule 1 (`invalid_time`): the duration is not a whole number or is 0 or less, the end is after 24:00, or a time is empty or badly formed. Each case has its own message. It has no DOM code.
- `/home/claude/se-practice/week-12/app/src/availability.js` - **the availability calculation.** It holds the fixed data: Room A-101 (fictional), plus `FIXED_BOOKINGS` B1 10:00-11:00 and B2 14:00-15:00, both frozen. It also holds `checkAvailability({ start, durationMinutes, roomBlocked, now, bookings })`, which returns `{ isAvailable, reasonCode, message }`. It runs validation first. Rules 2-6 come from the existing `checkBooking`/`availabilityReason` in booking.js, so the rule order is still written in one place. It works on a new list of bookings and never changes the input.
- `/home/claude/se-practice/week-12/app/src/availability.test.js` - 15 tests:
  - T1-T8, each title starting with its ID. They check the exact `{isAvailable, reasonCode, message}`.
  - T8 runs T1-T7 on a shared, unfrozen copy of the bookings and then checks the copy still equals B1 and B2 exactly. It also checks the fixed data. It runs T1-T7 again inside itself, so it still works when run alone.
  - R1-R7 check the rule order (1 before 2, 2 before 3, 4 before 5), the rule 1 details (30.5, "abc", "", -5, ending after 24:00, ending exactly at 24:00) and the page's input form ("60" as text, true/false for blocked).

**Rewritten (the UI display):**
- `/home/claude/se-practice/week-12/app/index.html` and `/home/claude/se-practice/week-12/app/src/main.js`:
  - The page shows Room A-101 with B1 and B2.
  - Inputs: current time (09:00), start (11:30), duration in minutes (60) and a blocked checkbox.
  - It shows Available/Unavailable and the message, plus the raw `isAvailable`, `reasonCode` and `message` fields.
  - main.js has no rules, and everything is shown with `textContent`.
  - The form uses `novalidate`, so typing 0 or 121 reaches the contract's own messages instead of the browser's.
  - The fields stack at phone width.

  ### Explain availability (Week 11): removed from the page
- I removed the button and panel. Two reasons:
  - Its `invalid_time` text ("the end time must be later than the start time") doesn't fit a start + duration request.
  - Its input check rejects an end of "24:00".
- `explain.js` and its tests are still there and still pass.
- `src/explain-panel.html` is now unused. I left it in place rather than delete it, since the folder isn't a git repo. You can delete it if you like.

  ### Test results (real output of `npm test`)
     ✓ src/explain.test.js (11 tests) 111ms
     ✓ src/booking.test.js (26 tests) 8ms
     ✓ src/availability.test.js (15 tests) 5ms
    
     Test Files  3 passed (3)
          Tests  52 passed (52)
That is the 37 original tests plus 15 new ones. Other checks:
- **Build:** `vite build` succeeds. I built into the scratchpad so no `dist/` was left in app/.
- **Dev server:** it returns 200 for `/`, `/src/main.js` and `/src/availability.js`.
- **Bug checks on copies:** I broke the code in scratchpad copies and ran the new tests against them. With "touching counts as overlap", only T7 failed. With "the check removes a booking", only T8 failed. So those two tests do catch real bugs.
- **Not checked:** I couldn't open a browser here, so I haven't seen the page render. The desktop and phone-width check and the screenshots `evidence/code-desktop.png` and `evidence/code-narrow.png` still need doing by hand.

  ### Limitations and assumptions
- **Bad times:** an empty or badly formed start or current time also returns `invalid_time`, with its own message. The contract only defines rule 1 for the duration and end, so this is my extension.
- **`roomBlocked`:** yes/no and true/false are accepted. Any other value throws a TypeError, because it's a programming error the user can't cause.
- **Booking IDs:** bookings are stored as "HH:MM" with IDs. The overlap message names the times ("Overlaps the booking 10:00-11:00."), not the B1/B2 ID.
- **Several overlaps:** if a request overlaps more than one booking, only the first one in the list is reported.
- **Not covered:** everything is the same day, with no dates or time zones. The current time is typed in, not read from the clock. Nothing is saved, so this is a check only, not a booking system.
- **Old room data gone:** the old page had three rooms (A101/B204/C310). The page now has only the single contract room A-101.
- **AGENTS.md is out of date:** it still describes the Week 10 AC1-AC6 contract and only names booking.js. I didn't edit it.
- **Checker risk:** `node_modules/` sits inside app/. The README checker's A2 ("no dependencies") may flag it unless your repo's .gitignore covers it.

  ### For lab report §4.1 (three parts)
| Part | File |
| --- | --- |
| Validation | `src/validation.js` |
| Availability calculation | `src/availability.js` (uses `src/booking.js`) |
| UI display | `src/main.js` and `index.html` |

Run commands: `npm test` and `npm run dev`.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/validation.js` | new file: rule 1 (`invalid_time`) and time parsing | accept | I read it: whole number check, <= 0, end after 24:00 (1440) are all there; R1-R7 tests and "abc", "-5" on the page give `invalid_time` |
| `src/availability.js` | new file: B1/B2 data and `checkAvailability()` | accept | rule order 1-6 is like the contract, overlap is `start < end_b && end > start_b`, so T7 (touching B2) is available; the list is frozen |
| `src/availability.test.js` | new file: T1-T8 and R1-R7 (15 tests) | accept | expected values are the same as §6, I did not let it change any; the 52-test run passed for me |
| `index.html` | rewritten: start + duration form, result box, no Explain button | accept | I opened it at 1280px and 375px and ran T1-T8 on the page, all match |
| `src/main.js` | rewritten: reads the form, calls `checkAvailability`, shows the result | accept | no rules inside, only `textContent`, so `<img src=x onerror=alert(1)>` cannot run |
| `src/explain-panel.html` | nothing, it left this Week 11 file in place, now unused | modify | I deleted it myself (`git rm`), nothing imports it after Explain was removed |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`code-desktop.png` (1280px wide) shows T2: now 09:00, start 10:30, 60 minutes, and the red "Unavailable" box with "Overlaps the booking 10:00-11:00." and `isAvailable false`, `reasonCode overlap`. The B1 and B2 list is still above. `code-narrow.png` (iPhone X, 375px) shows T1: the fields stack in one column and the green "Available - Room A-101 is available 11:30-12:30." box. Page width there was 375 (no side scroll). I did not have to change anything for phone width.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `available` · "Room A-101 is available 11:30-12:30." | PASS | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `overlap` · "Overlaps the booking 10:00-11:00." | PASS | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` · "Room A-101 is blocked." | PASS | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `invalid_time` · "Enter a duration from 1 to 120 minutes." | PASS | | |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `too_long` · "A booking can last at most 120 minutes." | PASS | | |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `past_time` · "Choose a start time later than now (09:00)." | PASS | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `available` · "Room A-101 is available 13:00-14:00." | PASS | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | list before and after T1-T7 on the page: B1 10:00-11:00, B2 14:00-15:00 · `unchanged` (test T8 also passed) | PASS | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | |
| Implementation | 3 | |
| Debugging | 0 | |
| Testing | 1 | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a git diff of every file, then `npx vitest run` (52 tests) and T1-T8 on the page; the PR on GitHub | |
| How it is exported | it is plain files in `app/`, any computer with Node runs `npm install` + `npm run dev` | |
| How it is version-controlled | git: baseline d238ea0, contract 3bc190a, build 8f0b98e on branch week-12 | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | typed `abc`, `-5` and `<img src=x onerror=alert(1)>` as the duration on my own page; read main.js for innerHTML | ok | | code: all three give `invalid_time` "Enter a duration from 1 to 120 minutes.", no alert box; main.js uses only `textContent` |
| Permissions and public sharing | who can open the code build | ok | | code: runs only on localhost with `npm run dev`, no deploy, no login, nothing public; the repo is my own |
| Secrets | looked for keys and .env in app/ | ok | | code: no API keys, no .env, the checker A2 finds no secret literal; no network calls at all |
| Connector access | does the build connect to any service or database | n/a | | code: n/a, no connector, the bookings are a constant in `availability.js` |
| Dependency and platform updates (SCA) | `npm audit` in week-12/app | issue | | code: "3 vulnerabilities (1 moderate, 2 critical)" in vitest 3.2.7 (`@vitest/mocker`, `tinypool`); dev-only, fix is `npm audit fix --force` = vitest 5 (breaking), not done yet |
| Safe manual runtime checks (DAST) | ran T1-T8 and the bad inputs on my own localhost page at 1280px and 375px | ok | | code: every case gave the expected code, page width 375 at phone size, no errors |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
