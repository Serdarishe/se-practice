# SIS #06 — Report

**Name:** Serdar Dundar (24B031016)
**Group:** CSCI-2208
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Campus Event Seats - a student reserves seats for a fictional club event |
| The feature (one line) | reserve 1-4 seats for "Robotics Club Demo Day" (20 seats): reject a bad ID, a bad seat count, a second reservation with the same ID and more seats than are left |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new (first commit cdd21a5: the empty sis-06 folder) |
| Code-based stack (language, framework) | plain JavaScript (ES modules) and HTML, no framework, no dependencies; tests with Node's built-in `node --test` |
| Low-code platform and plan | Google Sheets, free personal Google account |
| Assistant (tool) | Claude Code (my Claude session and its subagents) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Environment (OS, browser, editor, runtime versions) | code: Claude cloud session, Linux, Node v22, Python 3 for the static server, Chromium (Playwright) for the page; low-code: Windows 11, Google Chrome |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

The user is a KBTU student who wants to go to a club event and needs a seat. Today a club organiser collects names in chat messages, counts seats by hand and sometimes gives the same student two places or promises more seats than the room has. The application, Campus Event Seats, is for one fictional event, "Robotics Club Demo Day", with 20 seats. Four fictional reservations already exist (S101: 4, S102: 3, S103: 4, S104: 3), so 6 seats are free at the start.

The feature is one thing: reserve seats. The student enters a student ID (the letter S and three digits, for example S201) and a number of seats from 1 to 4. The feature checks the request in a fixed order and either reserves the seats and shows how many are left, or rejects it with one clear message and changes nothing. It rejects a bad ID, a bad seat count, a second reservation for the same ID, and a request for more seats than are left. The number of free seats is always visible.

In scope: the checks, the message, the list of accepted reservations, the free-seat count. Out of scope: cancelling or editing a reservation, more than one event, login, real student data, e-mails, payments and saving to a server.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request with enough seats shows "Reserved: S201, 2 seat(s). Seats left: 4." and the free seats go down by the number reserved | normal | T1, T2, T9 |
| AC2 | A seat count that is not a whole number from 1 to 4 (0, 5, "two") shows "Choose 1 to 4 seats." and changes nothing | invalid input | T3, T4, T6 |
| AC3 | A student ID that is empty or not S + 3 digits shows "Enter a student ID like S123." and changes nothing | invalid input | T5 |
| AC4 | A second request with an ID that already has a reservation shows "S206 already has a reservation. Nothing was reserved." and the free seats stay the same | normal | T7, T10 |
| AC5 | A request for more seats than are left fails with "Not enough seats: only 2 left. Nothing was reserved." and nothing is reserved | failure | T8 |
| AC6 | The number of free seats is shown at all times and is correct after every request | normal | the "Seats left" value in every case T1-T10 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `studentId`: text, after trimming spaces exactly the letter S and 3 digits (S000-S999), required. `seats`: a whole number from 1 to 4, required. Fixed data: capacity 20; existing reservations S101: 4, S102: 3, S103: 4, S104: 3 |
| Outputs | `status` (`reserved` or `rejected`), `code` (`reserved`, `invalid_id`, `invalid_seats`, `duplicate`, `not_enough`), `message` (one line of text), `seatsLeft` (a whole number 0-20). An accepted request is added to the list of reservations |
| Rules | checked in this order, the first that applies wins: 1 `invalid_id` - the ID is not S + 3 digits; 2 `invalid_seats` - seats is not a whole number 1-4; 3 `duplicate` - the ID already has a reservation; 4 `not_enough` - seats is more than the seats left; 5 `reserved` - add the reservation, seats left = seats left - seats. A rejected request never changes the reservations |
| Error feedback | `invalid_id`: "Enter a student ID like S123." · `invalid_seats`: "Choose 1 to 4 seats." · `duplicate`: "<ID> already has a reservation. Nothing was reserved." · `not_enough`: "Not enough seats: only <N> left. Nothing was reserved." · success: "Reserved: <ID>, <N> seat(s). Seats left: <L>." |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | S201, 2 (6 left) | `reserved`, "Reserved: S201, 2 seat(s). Seats left: 4." |
| 2 | S203, 5 | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 |
| 3 | S101, 1 | `duplicate`, "S101 already has a reservation. Nothing was reserved.", seats left 6 |
| 4 | S207, 4 then S208, 4 | second: `not_enough`, "Not enough seats: only 2 left. Nothing was reserved.", seats left 2 |
| 5 | (empty ID), 2 | `invalid_id`, "Enter a student ID like S123." |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/src/validation.js`: `parseStudentId`, `parseSeats` | trims the ID and accepts only S + 3 digits; accepts seats only as a whole number 1-4 (a number, or digits in a string); returns the clean value or `null`, no state and no messages |
| Core logic | `code/src/reservations.js`: `reserve`, `seatsLeft`, `createInitialState` | holds the fixed data (capacity 20, S101-S104), applies the rules in order (invalid_id, invalid_seats, duplicate, not_enough, reserved) and returns `{ state, result }`; pure, a rejection returns the same frozen state |
| User-facing output | `code/src/ui.js` and `code/index.html` | the form (Student ID, Seats, Reserve, Reset), and the status, code, message, seats left and the reservation list, all written with `textContent` |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
# run the tests (T1-T10)
node --test

# start the page (Linux / macOS)
python -m http.server 8000

# start the page (Windows)
py -m http.server 8000
```

All commands are run from the `code/` folder, then open http://localhost:8000/. There is nothing to install.

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-T7-duplicate.png`: the page after T7 - S206 sent twice; the second answer is red "rejected", code `duplicate`, "S206 already has a reservation. Nothing was reserved.", seats left 5, and the list shows S206 only once. `evidence/code-T8-not-enough.png`: after T8 - S207 took 4 seats, S208 asked for 4 and got `not_enough`, "Not enough seats: only 2 left. Nothing was reserved.", seats left 2. Both were taken with Chromium on my local server (`python3 -m http.server`), 1000px wide.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | gave a Claude Code subagent the contract (report §2.2, §2.3 and §5) and asked for plain JS with no dependencies, three separate files for validation, logic and output, `textContent` only, a Reset button, `node --test` cases T1-T10 with my expected values, and real test output (full prompt in §11.1) | so both versions are built from the same contract and nothing else, and so there is nothing to install or audit |
| 2 | edit | the assistant renamed the Reset button id from `reset` to `reset-button` after its own browser check: `id="reset"` inside the form hid `form.reset()`, so Reset threw "form.reset is not a function" | without it the old message stayed on screen after Reset, so the next test case would start from a wrong-looking page |
| 3 | decision | I kept the seats field as a text input, not `type="number"` | with a number input the browser sends an empty value for "two", so T6 could not test what the user typed; the validation in `validation.js` decides instead |
| 4 | decision | I accepted its choice that the ID needs a capital S (`s201` is `invalid_id`) and that only spaces around the ID are trimmed | the contract says "the letter S"; the spreadsheet uses the same exact check (`EXACT(LEFT(id,1),"S")`), so both versions agree |
| 5 | decision | I did not keep the assistant's Playwright script in the repo; I ran my own page check for T1-T10 and the hostile inputs (output in §5 and §7.3) | the brief does not require automated UI tests, and a script in /tmp is not evidence I can show; my own run is |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

Every case starts from the fixed data (capacity 20, S101-S104 reserved, 6 seats left). A case with two requests sends them one after the other.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | S201, 2 | `reserved`, "Reserved: S201, 2 seat(s). Seats left: 4." | `reserved`, "Reserved: S201, 2 seat(s). Seats left: 4.", seats left 4 | PASS | | |
| T2 | boundary | S202, 4 (the largest allowed) | `reserved`, "Reserved: S202, 4 seat(s). Seats left: 2." | `reserved`, "Reserved: S202, 4 seat(s). Seats left: 2.", seats left 2 | PASS | | |
| T3 | boundary | S203, 5 (one past the largest) | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | PASS | | |
| T4 | boundary | S204, 0 (one below the smallest) | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | PASS | | |
| T5 | invalid | (empty ID), 2 | `invalid_id`, "Enter a student ID like S123.", seats left 6 | `invalid_id`, "Enter a student ID like S123.", seats left 6 | PASS | | |
| T6 | invalid | S205, "two" | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | PASS | | |
| T7 | repeated | S206, 1 and then the same S206, 1 again | 1st `reserved`, seats left 5; 2nd `duplicate`, "S206 already has a reservation. Nothing was reserved.", seats left 5 | 1st `reserved`, seats left 5; 2nd `duplicate`, "S206 already has a reservation. Nothing was reserved.", seats left 5 (code-T7-duplicate.png) | PASS | | |
| T8 | error | S207, 4 and then S208, 4 | 1st `reserved` (2 left); 2nd `not_enough`, "Not enough seats: only 2 left. Nothing was reserved.", seats left 2 | 1st `reserved`, 2 left; 2nd `not_enough`, "Not enough seats: only 2 left. Nothing was reserved.", seats left 2 (code-T8-not-enough.png) | PASS | | |
| T9 | boundary | S207, 4 and then S209, 2 (exactly the seats left) | 2nd `reserved`, "Reserved: S209, 2 seat(s). Seats left: 0." | 1st `reserved`, 2 left; 2nd `reserved`, "Reserved: S209, 2 seat(s). Seats left: 0.", seats left 0 | PASS | | |
| T10 | error | S101, 1 (S101 is in the fixed data) | `duplicate`, "S101 already has a reservation. Nothing was reserved.", seats left 6 | `duplicate`, "S101 already has a reservation. Nothing was reserved.", seats left 6 | PASS | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
