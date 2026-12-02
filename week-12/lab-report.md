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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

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
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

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
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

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
