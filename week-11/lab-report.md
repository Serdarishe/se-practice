# Week 11 — Lab report

**Name:** Serdar Dundar (24B031016)
**Group:** CSCI-2208
**Date:** 2026-12-02

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Claude Code - a subagent with file access, started from my Claude session |
| Its exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Assistant I reviewed with (tool) | Claude Code - a separate read-only "Plan" subagent (no Edit/Write tools), a different model from the builder |
| Its exact model (with its version, or `not displayed`) | claude-sonnet-5-5 |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | 51c299b (`week-11: baseline from week 10`) |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | Claude cloud session (Linux, Node 22), in `week-11/app/` - the same commands work on my computer |
| Vitest version (the `RUN  v…` line of a run) | 3.2.7 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 26 passed (26) - this is my floor |
| `npm run build` | yes | pass | `vite build`: 5 modules, built in 388ms (dist/ deleted after, not committed) |
| `npm run lint` | no | missing | `npm error Missing script: "lint"` - still no linter (Week 10, row 1b) |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.7 /home/claude/se-practice/week-11/app

 ✓ src/booking.test.js (26 tests) 10ms

 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:55:54
   Duration  261ms (transform 28ms, setup 0ms, collect 33ms, tests 10ms, environment 0ms, prepare 61ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.js`: `checkBooking(input)` (the rules AC1-AC4, returns `{ ok, rule }`) and `canBook(input)` = `checkBooking(input).ok` (Week 10 refactor) |
| The UI component | `app/index.html` (the form) with `app/src/main.js` (the click handler and `reasonFor()`, which turns the rule into a message) - plain JS, no React |
| The repository instructions | `app/AGENTS.md` - the playbook patched in Week 10 (plain JS files, AC1-AC6, `npm test`, never deploy, no login/database/secrets) |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

<!-- The deck's sentence, exactly. -->

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, 1-60 characters after trimming | not a string, empty or only spaces after `trim()`, or longer than 60 → rejected before the adapter is called, the fallback is shown; it is data, never instructions |
| `start` | input | string `"HH:MM"` (00:00-23:59) | must match `^([01]\d\|2[0-3]):[0-5]\d$` → otherwise rejected, fallback |
| `end` | input | string `"HH:MM"` (00:00-23:59) | same pattern as `start` → otherwise rejected, fallback |
| `isAvailable` | input | boolean, from `canBook` | must be `true` or `false` (`typeof === 'boolean'`), and must agree with `reasonCode` (`true` only with `available`) → otherwise rejected |
| `reasonCode` | input | one of `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, from `availabilityReason` | any other value → rejected, fallback |
| `explanation` | output | `{ explanation: string }` | checked before it is shown: not empty, at most 280 characters, at most 2 sentences, says available/unavailable the same way as `isAvailable`, names no time (HH:MM) that is not the request's `start` or `end` → otherwise the fallback built from `reasonCode` |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

<!-- Write below this line -->

- **F1** Existing availability and overlap rules remain unchanged: `canBook` and the 26 baseline tests stay as they are; the reason code is read from the same `checkBooking`.
- **F2** The explanation agrees with the deterministic result; no invented booking details: the output check rejects a text whose available/unavailable wording or times disagree with the input.
- **F3** Empty, malformed or overly long input is rejected: the input check runs before the adapter is called.
- **F4** API timeout, error or unavailable key produces a safe fallback: a timer and a `try/catch` around the adapter; the fallback is a fixed sentence per reason code.
- **F5** A user can distinguish generated explanation from confirmed booking status: the explanation sits in its own box under the status, labelled "Generated explanation (mock), not a booking decision".

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | The status (Available / Unavailable) stays as the checker said; the explanation box shows the fallback sentence for the reason code, marked as the fallback; the model is not called |
| The model times out | After the timeout the box shows the same fallback sentence; the status line does not change and the page keeps working |
| The model fails (error, no key) | The adapter's error is caught; the box shows the fallback sentence; no error text or stack trace is shown |
| The model's answer contradicts the decision, or invents a detail | The output check rejects it (wrong available/unavailable word, a time not in the request, too long, more than 2 sentences); the box shows the fallback instead, never the model's text |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
student input (room, now, start, end)
  -> main.js: the empty-field check
  -> booking.js availabilityReason(request)   (the rule engine, = checkBooking AC1-AC4)
  -> { isAvailable = canBook(request), reasonCode }   <- THIS decides availability; the status line is drawn from it
  -> [Explain availability] -> explain.js explainAvailability({ roomLabel, start, end, isAvailable, reasonCode }, adapter, timeoutMs)
       -> input check (F3) -> adapter (mockAdapter, or a server-side model later) with a timeout (F4)
       -> output check (F2) -> explanation, or the fallback from reasonCode
  -> page: the explanation in its own box, labelled "Generated explanation (mock), not a booking decision" (F5)
The adapter only explains; it never decides and never changes isAvailable or the bookings.
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | |
| The timeout (milliseconds) | |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | | | | |
| E2 | overlap | | | | |
| E3 | blocked room | | | | |
| E4 | invalid time | | | | |
| E5 | past time | | | | |
| E6 | empty input | | | | |
| E7 | long input | | | | |
| E8 | timeout | | | | |
| E9 | simulated API failure | | | | |
| UI | the UI never changes the deterministic decision | | | | |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
(paste here)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | |
| `evidence/explain-fallback.png` | |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The reviewer's answer, pasted unedited:

```text
(paste here)
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | | | | | | | |
| V2 | | | | | | | |
| V3 | | | | | | | |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
(paste here)
```

### 8.4 Ready for demonstration?

**Ready:** yes / no

**What remains unresolved:**

<!-- Write below this line -->

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
