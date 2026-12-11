# Week 13 — Lab report

**Name:** Serdar Dundar (24B031016)
**Group:** CSCI-2208
**Date:** 2026-12-12

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 803f57c |
| Stack (language, framework, test runner) | JavaScript, Vite, Vitest |
| Test command | `npm test` (runs `vitest run`) |
| My GitHub username | Serdarishe |
| My reviewer's GitHub username (reviews my PR) | (paste here) |
| The classmate whose PR I review (GitHub username) | (paste here) |
| AI chat for Parts 7–8 (tool) | (paste here) |
| Its exact model (with its version, or `not displayed`) | (paste here) |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm install` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*`, `node_modules/`, `dist/`, `coverage/`, `.vite/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules
week-13/app/.gitignore:2:.env	week-13/app/.env
week-13/app/.gitignore:6:node_modules/	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ cd week-13/app && npm test
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 .../se-practice/week-13/app

 ✓ src/booking.test.js (26 tests) 7ms
 ✓ src/explain.test.js (11 tests) 112ms
 ✓ src/availability.test.js (15 tests) 6ms

 Test Files  3 passed (3)
      Tests  52 passed (52)
   Start at  00:02:16
   Duration  757ms (transform 80ms, setup 0ms, collect 102ms, tests 124ms, environment 0ms, prepare 156ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #20 | #21 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30, 121 min the page shows `too_long` and only "A booking can last at most 120 minutes." It does not say what was entered or what to do. | No test pins the 121-minute message: the old T5 test checks the old text only, nothing says the message must name 121 and 120. |
| Expected behaviour | Reason code stays `too_long`. The message says what was entered (121), the limit (120 minutes) and what to do (choose 120 or less, or split the booking). | A C3 test for 11:30 + 121 min that fails if the reason code is not `too_long` or the message does not name 121 and 120. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes (121 stays `too_long`); AC6 invalid inputs show understandable feedback (message names 121, 120 and the next step); no other reason code changes (C1-C7). | C3: 121 min returns `too_long` and a message naming 120; C2: 120 min is still `available`; the whole suite passes. |
| Owner (assignee) | Serdarishe | Serdarishe |
| Labels | enhancement | test |
| Status (board column or open / closed) | (paste here) | (paste here) |
| Linked to | #21 (it says Related to #20) | Related to #20 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
(paste here)

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13, at the baseline commit 803f57c |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| a29806e | Explain the 120-minute limit for long requests (#20) | #20 |
| b522667 | Add C3 regression test for 121 minutes (#21) | #21 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| src/availability.js | only the `too_long` line in `messageFor`: the message now says the entered duration, the 120-minute limit and what to do | #20 |
| src/availability.test.js | T5 expects the new message; new tests C3 (121 is `too_long`, message names 121 and 120) and C2 (120 still `available`) | #20, #21 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | invalid_time - Enter a duration from 1 to 120 minutes. | invalid_time - Enter a duration from 1 to 120 minutes. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | `available` | available - Room A-101 is available 11:30-13:30. | available - Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, with the new message | too_long - A booking can last at most 120 minutes. | too_long - 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings. | PASS |
| C4 | 10:30, 60 min | `overlap` | overlap - Overlaps the booking 10:00-11:00. | overlap - Overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | room_blocked - Room A-101 is blocked. | room_blocked - Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min (ends when B2 starts) | `available` | available - Room A-101 is available 13:00-14:00. | available - Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1-C6, then look at the bookings | `unchanged` (still B1 and B2) | unchanged - B1 10:00-11:00, B2 14:00-15:00 | unchanged - B1 10:00-11:00, B2 14:00-15:00 | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->
`app/src/availability.test.js`, "C3: 121 minutes is too_long and says the limit" (plus "C2: 120 minutes is still available (the limit itself is allowed)").

The test command and its **real** output on the branch:

```text
$ git checkout fix/duration-feedback
$ cd week-13/app && npm test
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 .../se-practice/week-13/app

 ✓ src/explain.test.js (11 tests) 110ms
 ✓ src/availability.test.js (17 tests) 6ms
 ✓ src/booking.test.js (26 tests) 8ms

 Test Files  3 passed (3)
      Tests  54 passed (54)
   Start at  00:02:51
   Duration  759ms (transform 75ms, setup 0ms, collect 100ms, tests 124ms, environment 0ms, prepare 150ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
`before.png`: the page on the baseline (803f57c) with now 09:00, start 11:30, duration 121: Unavailable, reasonCode `too_long`, message "A booking can last at most 120 minutes." `after.png`: the same request on fix/duration-feedback (b522667): still Unavailable and `too_long`, the message is now "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings." Bookings B1 and B2 are the same in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | (paste here) |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit for a 121-minute request |
| Issues linked | #20, #21 |

The description as it stands on GitHub, pasted:

```text
## Problem
For 11:30 + 121 min the page says only "A booking can last at most 120 minutes." It not say what student typed and what to do. Issue #20 is about the message, issue #21 is about the test for it. Reason code stay too_long, no booking decision change.

## Changed files
- week-13/app/src/availability.js - only the too_long message line
- week-13/app/src/availability.test.js - T5 use new message, new test C3 (121 is too_long, message say 121 and 120) and C2 (120 still available)

## Test evidence
- npm test on this branch: 3 files, 54 tests passed (baseline was 52)
- C1-C7 before and after: all reason codes same (invalid_time, available, too_long, overlap, room_blocked, available, bookings unchanged). Only C3 message is new. 7/7 PASS
- before.png and after.png below

## Risks
- message now have the number from input (end - start). It is only number, from validation, not user text, so no injection
- other tests or screens that check the old text exact will break (I updated T5)
- explain.js fallback text for too_long is old text still, it is not on this page so I not changed it
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #21: add and keep the C3 regression test (11:30 + 121 min is `too_long` and the message names 121 and 120; C2 120 min stays `available`), for the message of #20 |
| Allowed files | edit only `app/src/availability.test.js`; read only `app/src/availability.js`, `app/src/booking.js`, `app/src/validation.js`, `app/package.json`, `app/README.md`, `app/AGENTS.md` |
| Allowed commands | `git status`, `git diff`, `git log`, `git checkout -b agent/c3-regression-test` (from fix/duration-feedback), `git add` + `git commit` on that branch, `npm ci`, `npm test`; nothing else |
| Runtime limit | 20 minutes in total, `npm test` at most 5 runs; stop and report if it is not done |
| Sandbox | a fresh container with a clone of se-practice only, no GitHub token with write to main or week-13, no network except the npm registry for `npm ci`, fictional data B1/B2 only |
| Forbidden | reading or adding secrets, keys, tokens or `.env`; any production access; deploy or publish (`npm run build` for release, Netlify, `--prod`); a direct push or merge into `main` or `week-13`; changing booking rules, reason codes, B1/B2 or files outside the allowed list; adding packages |
| Must return | the branch `agent/c3-regression-test`, `git diff` against fix/duration-feedback, the full `npm test` log (54+ tests, 0 failed), and a draft pull request into fix/duration-feedback with Problem / Changed files / Test evidence / Risks |
| Human approval | Serdarishe reads the diff and the test log, then the classmate reviewer approves on GitHub; only a human merges, never the agent |
| Rollback | close the draft PR and delete the branch `agent/c3-regression-test`; if it was merged already, `git revert` the merge commit on week-13 and rerun `npm test` |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | | |
| Diff is focused; no secrets or unrelated changes | | |
| Required tests pass and evidence is visible | | |
| Reviewer questions are answered | | |
| Human reviewer approves before merge | | |

**Decision:** MERGED / NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | |
| Blocker and next step (if NO MERGE) | |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
(paste here)
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | |
| Branch | |
| Commit IDs | |
| Pull request | |
| Reviewer | |
| Test result | |
| Final merge status | |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
