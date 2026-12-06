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
| Platform | Google Sheets (web), file "Campus Event Seats" with sheets Event, Reservations and Requests |
| Plan (`free` and its name) | free Google account (personal, no Workspace, no paid plan) |
| Built-in AI used? (`no` / `yes`: what it generated) | no - Gemini in Sheets was not used. The formulas were written by Claude (my main session, claude-opus-5-5) as an .xlsx from the same contract; I imported it and ran T1-T10 myself (see AI_USAGE.md and §11.3) |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/Campus_Event_Seats.xlsx` - Файл → Скачать → Microsoft Excel after all tests: all three sheets and every formula |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | sheet Requests, one request per row: column A `studentId` (text) and column B `seats` (a number), the yellow cells; a new row is a new request, deleting A:B is the reset |
| Rules | column C `code`, one formula per row in the contract order: invalid_id (G = TRIM(A) is not S + 3 digits) → invalid_seats (B is not a number, not whole, < 1 or > 4) → duplicate (ID in Reservations or in an earlier `reserved` row) → not_enough (B > the seats left before this row) → reserved |
| Outputs | column D `message` (the exact contract texts), E `seats left` after this row, F `status` (reserved / rejected); sheet Event cell B4 "seats left now" for AC6 |
| Sample data | sheet Event: capacity 20; sheet Reservations: S101 4, S102 3, S103 4, S104 3 (fictional, 6 left) |
| Expressions | C2: `=IF(AND(A2="",B2=""),"",IFERROR(IF(NOT(AND(LEN(G2)=4,EXACT(LEFT(G2,1),"S"),CODE(MID(G2,2,1))>=48,...)),"invalid_id",IF(NOT(ISNUMBER(B2)),"invalid_seats",IF(OR(B2<>INT(B2),B2<1,B2>4),"invalid_seats",IF(COUNTIF(Reservations!$A$2:$A$5,G2)+COUNTIFS($G$1:G1,G2,$C$1:C1,"reserved")>0,"duplicate",IF(B2>(Event!$B$3-SUM(Reservations!$B$2:$B$5)-SUMIFS($B$1:B1,$C$1:C1,"reserved")),"not_enough","reserved"))))),"invalid_id"))`; E2: the same seats-left-before minus B2 when reserved; D2: nested IF on C2 with the five texts; Event!B4: `=B3-SUM(Reservations!B2:B5)-SUMIFS(Requests!B2:B31,Requests!C2:C31,"reserved")`. All formulas are in the export |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| A formula cannot write a new row, so the sheet cannot "save" a reservation by itself | each request is a row the user types; a row whose code is `reserved` counts as the reservation, and later rows read the rows above it |
| No button and no form without Apps Script (and no Google Form, which would add rows of its own) | the yellow cells are the form; the result appears as soon as Enter is pressed |
| `OR()` evaluates every part, so `INT("two")` made the whole formula an error and T6 showed `invalid_id` in my first version | a separate `IF(NOT(ISNUMBER(B)),"invalid_seats",...)` before the `OR`; I found it when I checked the formulas in LibreOffice before the import |
| No regular expression that also works in Excel/LibreOffice export (`REGEXMATCH` is Google-only) | the ID check uses LEN, EXACT(LEFT) and CODE of each digit, so the exported .xlsx keeps working |
| Only 30 request rows have formulas, and nothing protects the formula cells | enough for T1-T10; a typo in C:G would break the rule, so I only type in A:B |
| Reset means deleting the typed rows by hand | this is the same as the page's Reset button: back to the fixed data, 6 seats left |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

No result in §5 is mocked or simulated: every low-code verdict is what the Sheets formulas showed when I typed the input. **Incomplete:** there is no real form or button (the cells are the form), formula cells are not protected, and only 30 request rows are prepared. Saving to a server is out of scope for both versions.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

Every case starts from the fixed data (capacity 20, S101-S104 reserved, 6 seats left). A case with two requests sends them one after the other.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | S201, 2 | `reserved`, "Reserved: S201, 2 seat(s). Seats left: 4." | `reserved`, "Reserved: S201, 2 seat(s). Seats left: 4.", seats left 4 | PASS | C2 `reserved`, "Reserved: S201, 2 seat(s). Seats left: 4.", E2 4 | PASS |
| T2 | boundary | S202, 4 (the largest allowed) | `reserved`, "Reserved: S202, 4 seat(s). Seats left: 2." | `reserved`, "Reserved: S202, 4 seat(s). Seats left: 2.", seats left 2 | PASS | C2 `reserved`, "Reserved: S202, 4 seat(s). Seats left: 2.", E2 2 | PASS |
| T3 | boundary | S203, 5 (one past the largest) | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | PASS | C2 `invalid_seats`, "Choose 1 to 4 seats.", E2 6 | PASS |
| T4 | boundary | S204, 0 (one below the smallest) | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | PASS | C2 `invalid_seats`, "Choose 1 to 4 seats.", E2 6 | PASS |
| T5 | invalid | (empty ID), 2 | `invalid_id`, "Enter a student ID like S123.", seats left 6 | `invalid_id`, "Enter a student ID like S123.", seats left 6 | PASS | C2 `invalid_id`, "Enter a student ID like S123.", E2 6 | PASS |
| T6 | invalid | S205, "two" | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | `invalid_seats`, "Choose 1 to 4 seats.", seats left 6 | PASS | C2 `invalid_seats`, "Choose 1 to 4 seats.", E2 6 | PASS |
| T7 | repeated | S206, 1 and then the same S206, 1 again | 1st `reserved`, seats left 5; 2nd `duplicate`, "S206 already has a reservation. Nothing was reserved.", seats left 5 | 1st `reserved`, seats left 5; 2nd `duplicate`, "S206 already has a reservation. Nothing was reserved.", seats left 5 (code-T7-duplicate.png) | PASS | C2 `reserved` (E2 5), C3 `duplicate`, "S206 already has a reservation. Nothing was reserved.", E3 5 (lowcode-T7-duplicate.png) | PASS |
| T8 | error | S207, 4 and then S208, 4 | 1st `reserved` (2 left); 2nd `not_enough`, "Not enough seats: only 2 left. Nothing was reserved.", seats left 2 | 1st `reserved`, 2 left; 2nd `not_enough`, "Not enough seats: only 2 left. Nothing was reserved.", seats left 2 (code-T8-not-enough.png) | PASS | C2 `reserved` (E2 2), C3 `not_enough`, "Not enough seats: only 2 left. Nothing was reserved.", E3 2 (lowcode-T8-not-enough.png) | PASS |
| T9 | boundary | S207, 4 and then S209, 2 (exactly the seats left) | 2nd `reserved`, "Reserved: S209, 2 seat(s). Seats left: 0." | 1st `reserved`, 2 left; 2nd `reserved`, "Reserved: S209, 2 seat(s). Seats left: 0.", seats left 0 | PASS | C2 `reserved` (E2 2), C3 `reserved`, "Reserved: S209, 2 seat(s). Seats left: 0.", E3 0 | PASS |
| T10 | error | S101, 1 (S101 is in the fixed data) | `duplicate`, "S101 already has a reservation. Nothing was reserved.", seats left 6 | `duplicate`, "S101 already has a reservation. Nothing was reserved.", seats left 6 | PASS | C2 `duplicate`, "S101 already has a reservation. Nothing was reserved.", E2 6 | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

I ran the review in a Claude Code **Plan** subagent (claude-opus-5-5): it has no Edit, Write or NotebookEdit tool, and the prompt says it may not modify files or run commands that write. It got the path to `code/` and to the contract in `report.md` §2.2-2.3, after the code was committed (c21206d). It ran no tests. Afterwards `git status --short sis-06/code` printed nothing, so nothing in `code/` changed.

What you sent, exactly:

```text
Review my small app in /home/claude/se-practice/sis-06/code/ (plain JavaScript ES modules, one HTML page, tests with node --test). The contract it must follow is in /home/claude/se-practice/sis-06/report.md sections 2.2 and 2.3.

You may NOT modify, create, move or delete any file, and do not run commands that write anything (no npm install, no git add/commit/checkout, no file edits). You may read files. Do not invent test results or command output: if a finding needs a run to be sure, say "needs a run" and name the command or the steps.

Review it in these five areas: correctness (against the contract), security, maintainability, testing, and failure handling. Give 6 to 10 findings, most important first. For each: the area, the file and line, what is wrong and why it matters, and how I can check it myself. Say clearly when something is only a guess. Reply in plain text, no code fences, no lines starting with "#".
```

The answer, pasted unedited (its own code quotes shown as ''' so this block does not break):

```text
Code review of sis-06/code, checked against report.md sections 2.2 and 2.3

Scope: I read code/index.html, code/src/ui.js, code/src/reservations.js, code/src/validation.js, code/test/reservations.test.js, code/package.json, code/README.md and report.md. I did not run anything, so I report no test output. To see whether the tests pass now, run "node --test" in code/ (needs a run).

Overall: the core logic in reservations.js follows the contract. The rule order is invalid_id, invalid_seats, duplicate, not_enough, reserved. All five messages match section 2.3 word for word. A rejected request returns the same state object, and every case in T1-T10 and in example rows 1-5 gives the expected answer when I trace it by hand. All output goes through textContent, so I found no XSS path. Most of the findings below are about tests, failure handling and running the app, not about wrong answers.

1. Area: testing. File: code/test/reservations.test.js lines 9-91, against code/src/reservations.js lines 44-62.
What is wrong: no test sends a request where two rules apply at once, so nothing tests the rule order in section 2.3. I traced every adjacent swap of two checks in reserve() and all ten tests still pass after each one. T5 has a valid seat count. T3, T4 and T6 have new valid IDs. T10 and T7 have enough seats left. A broken order would go unnoticed, and the contract's "first that applies wins" would be untested.
How to check: in a throwaway copy, swap the invalid_seats block (lines 50-53) with the duplicate block (lines 55-57) and run "node --test". By my reading all ten still pass, but that needs a run. Cases that would catch it: ("", "9") must be invalid_id, ("S101", "5") must be invalid_seats, and S101 with 4 seats after S207 took 4 must be duplicate, not not_enough.

2. Area: testing. Files: code/test/reservations.test.js lines 47-50; code/src/validation.js lines 4, 15, 20.
What is wrong: AC3 says "empty or not S + 3 digits", but T5 only tests the empty ID. These ID inputs are never tested: "S12", "S2011", "s201", "X201", and " S201 " (the contract says "after trimming spaces"). The comment on line 20 says parseSeats rejects "2.5", "", "-1" and "1e0", but no test checks this. Seats are only ever passed as strings. A regex or trim mistake would pass every current test.
How to check: read the ten tests and note that every ID except T5's is a valid S + 3 digits with no spaces. Then add a few cases or call parseStudentId and parseSeats directly with the inputs above.

3. Area: failure handling. File: code/index.html lines 27, 42, 48.
What is wrong: the form has no action or method, and only ui.js (a module script) stops the normal submit. If the module does not load, pressing Reserve does a normal GET submit that reloads the page. This happens when index.html is opened by double-click as file://, which the README warns about, or when the path is wrong or JavaScript is off. The student ID and seat count end up in the address bar (?studentId=...&seats=...). There is no message, and "Seats left" stays empty, so AC6 ("shown at all times") does not hold in that case. There is also no noscript text telling the user what went wrong.
How to check: double-click index.html to open it as a file, type S201 and 2, press Reserve, and look at the address bar and the Seats left line. I expect the reload and the query string from how HTML forms work, but it needs a run in your browser.

4. Area: security. File: code/README.md lines 23 and 26.
What is wrong: "python -m http.server 8000" and "py -m http.server 8000" listen on all network interfaces by default, not just your own machine. Anyone on the same network (for example campus Wi-Fi) can open the page and browse a directory listing of everything under code/, including test/ and package.json. The data is fictional, so the impact is low, but it is a real exposure, and you need it for section 7.1 (attack surfaces) and 7.2. Fix: add "--bind 127.0.0.1".
How to check: start the server, read the "Serving HTTP on ..." line it prints (needs a run), then from your phone on the same Wi-Fi open http://<laptop IP>:8000/.

5. Area: security / correctness (design limit, not a contract break). File: code/src/ui.js line 6 and lines 46-52.
What is wrong: all state lives in one page's memory. Every rule runs only in the browser, which the student controls. A reload or Reset wipes all accepted reservations. The duplicate rule only holds within one page load: S201 can reserve again after a reload. Two tabs each start with 6 free seats, so 12 seats can be "reserved" when only 6 are free. Section 2.1 puts saving to a server out of scope, so this does not break the contract. But it belongs in 9.1 "Remaining limitations" and "Residual security risks", and in 7.1 "Likely misuse".
How to check: open the page in two tabs and reserve S207, 4 in each. Both should say "reserved" (needs a run).

6. Area: maintainability. Files: code/src/reservations.js line 52, code/index.html line 30, code/src/validation.js lines 7-8.
What is wrong: MIN_SEATS and MAX_SEATS are exported constants, but the message "Choose 1 to 4 seats." and the label "Seats (1-4)" hard-code 1 and 4. If someone changes MAX_SEATS, validation changes but the page still says 1 to 4. The same goes for the S123 example and the S + 3 digits pattern. The rule lives in one place and its description in two other places.
How to check: search code/ for "1 to 4" and "1-4" and compare with validation.js lines 7-8.

7. Area: failure handling. File: code/src/ui.js lines 8-18 and 38-44.
What is wrong: the getElementById results are never checked. If an id in index.html is renamed or mistyped, the module throws on load, the page just sits there with empty fields, and the only sign is in the developer console. The submit handler also has no try/catch, so if reserve() ever threw, the previous request's message would stay on screen and look like the answer to the new request. This second part is only a guess about future risk: with string input from the form, I do not see how reserve() can throw today.
How to check: in a throwaway copy, rename id="seats-left" in index.html, serve the page, try to reserve, and open the browser console (F12).

8. Area: testing. Files: code/src/ui.js (whole file), code/test/reservations.test.js lines 29-35 and 57-86.
What is wrong: the page itself has no automated test. AC6 is about what is shown on the page, but the Node tests only check result.seatsLeft, not the Seats left field, the list, or the Reset button. Your only page evidence so far is two screenshots (evidence/code-T7-duplicate.png, evidence/code-T8-not-enough.png). Some tests are also thinner than the others: T2 does not check that the reservation was added to the list, and in T7, T8 and T9 the first request's message is never checked.
How to check: list evidence/ and compare it with T1-T10. For the page, run each case after Reset and record the Seats left value (manual run, or a Playwright script).

9. Area: maintainability. Files: code/package.json lines 1-5, code/README.md lines 5 and 23.
What is wrong: package.json has no "scripts": {"test": "node --test"}, so "npm test" probably fails with a missing-script error (needs a run). There is also no "engines" field, although the tests use structuredClone and Array.prototype.at, which need a recent Node (the README says it was tested on v22). Which files "node --test" finds with no arguments also depends on the Node version. On many Linux systems there is no "python" command, only "python3", so the Linux/macOS line in the README may fail as written. This is a guess about the reader's machine.
How to check: in code/, run "npm test", "node --version" and "node --test" on your Windows machine, and "which python" on Linux.

10. Area: correctness (minor; the contract does not say either way). File: code/src/validation.js lines 5, 15, 26-30.
What is wrong: parseSeats accepts leading zeros ("02", "0004" both become a valid count) and trims spaces around seats. The contract only says "a whole number from 1 to 4" and only mentions trimming for the ID. trim() also strips tabs, newlines and non-breaking spaces, while the contract says "spaces". None of this gives a wrong T-case result, but decide what you want, write it in section 2.3, and add a test so the low-code version can match it.
How to check: run node --input-type=module -e "import {parseSeats} from './src/validation.js'; console.log(parseSeats('02'), parseSeats(' 2 '), parseSeats('2.5'))" in code/. By my reading it prints 2 2 null, but that needs a run.

Note for the main session: the user's memory says he wants a plain hyphen instead of the long dash, and "py" instead of "python" in commands he runs. I wrote the report with that in mind, and README line 26 already uses "py" for Windows. I found nothing new to save to memory.

Critical files for implementation:
/home/claude/se-practice/sis-06/code/test/reservations.test.js
/home/claude/se-practice/sis-06/code/src/reservations.js
/home/claude/se-practice/sis-06/code/src/validation.js
/home/claude/se-practice/sis-06/code/index.html
/home/claude/se-practice/sis-06/code/README.md
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | No test checks the rule order when two rules apply at once | testing | swapped the `invalid_seats` and `duplicate` blocks in a throwaway copy of `code/src/reservations.js` and ran `node --test`; then `reserve(initial, "S101", "5")` | confirmed | all 10 tests still passed (`# pass 10`) and the copy answered `duplicate` instead of `invalid_seats`, so T1-T10 cannot catch a wrong order (`code/test/reservations.test.js`) |
| 2 | IDs like "S12", "s201", " S201 " and seats like "2.5" are never tested | testing | listed every ID used in `code/test/reservations.test.js` | confirmed | all IDs are valid S + 3 digits except the empty one in T5; no test passes a malformed ID or "2.5" |
| 3 | Without the script, Reserve reloads the page and puts the input in the address bar | failure handling | opened `code/index.html` as a file in Chromium, typed S201 and 2, pressed Reserve | confirmed | URL became `.../code/index.html?studentId=S201&seats=2`, Message and Seats left were empty (`code/index.html` line 27 had no submit guard) |
| 4 | The README's server listens on every network interface | security | ran `python3 -m http.server 8017` and read its first line | confirmed | `Serving HTTP on 0.0.0.0 port 8017`: anyone on the same Wi-Fi can open the page and the folder listing of `code/` (`code/README.md` line 23) |
| 5 | Two tabs each have their own 6 seats, so 12 seats can be "reserved" | correctness | opened two tabs on my local page and reserved S207, 4 in each | confirmed | both tabs said `reserved` with 2 left; all state is in page memory (`code/src/ui.js` line 6); saving is out of scope in §2.1, so this is a design limit, not a contract break |
| 6 | "1 to 4" is written in the message and the label, separate from `MAX_SEATS` | maintainability | searched `code/src` and `code/index.html` for "1 to 4" and "(1-4)" | confirmed | `code/src/reservations.js:52` and `code/index.html:30` hard-code it while `code/src/validation.js` exports `MIN_SEATS`/`MAX_SEATS` |
| 7 | A wrong element id breaks the page with errors only in the console | failure handling | renamed `id="seats-left"` in a throwaway copy, served it, reserved S201, 2 | confirmed | two page errors "Cannot set properties of null (setting 'textContent')" and no seats-left value, nothing on the page says why (`code/src/ui.js` lines 8-18) |
| 8 | The page itself has no automated test | testing | read `code/test/reservations.test.js` and the folder | confirmed | `code/test/reservations.test.js` only calls `reserve()`, nothing tests `code/src/ui.js`; the page was checked by my Playwright run (§5), which is not in the repo |
| 9 | `npm test` does not work, and the Linux line `python ...` may fail | maintainability | ran `npm test` and `which python` in `code/` | plausible | `npm error Missing script: "test"` is real, but README says `node --test`, which works; `python` exists here (`/usr/local/bin/python`), so the second half is only a guess about other machines |
| 10 | Seats accepts "02" and " 2 " | correctness | ran `parseSeats('02'), parseSeats(' 2 '), parseSeats('2.5')` | unsupported | it printed `2 2 null`, but the contract only says "a whole number from 1 to 4", and Google Sheets also reads 02 as 2, so it is not a defect against the contract |

### 6.3 The first fix

**Finding:** #3

**What I changed, and why:**

In `code/index.html` I added `onsubmit="return false"` to the form, so the browser never does its own GET submit, and a default Message text that says the script did not load and how to start the page. `ui.js` replaces that text with `-` as soon as it loads, so with the script nothing changes for the user. I chose this over a `<noscript>` tag because the problem here is a module that fails to load (file://), not JavaScript being off.

The diff (`git diff`), or `not feasible` and why:

```text
$ git diff   (commit fa52e08)
diff --git a/sis-06/code/index.html b/sis-06/code/index.html
index 7e19b1d..3e84773 100644
--- a/sis-06/code/index.html
+++ b/sis-06/code/index.html
@@ -24,7 +24,7 @@
   <h1>Campus Event Seats</h1>
   <p class="sub"><span id="event-name"></span> - capacity <span id="capacity"></span> seats (fictional data)</p>
 
-  <form id="reserve-form" autocomplete="off" novalidate>
+  <form id="reserve-form" autocomplete="off" novalidate onsubmit="return false">
     <label for="student-id">Student ID</label>
     <input id="student-id" name="studentId" type="text" placeholder="S123">
     <label for="seats">Seats (1-4)</label>
@@ -38,7 +38,7 @@
   <dl aria-live="polite">
     <dt>Status</dt><dd id="out-status"></dd>
     <dt>Code</dt><dd id="out-code"></dd>
-    <dt>Message</dt><dd id="out-message"></dd>
+    <dt>Message</dt><dd id="out-message">The page script did not load, so nothing can be reserved. Start it with "py -m http.server 8000" in the code folder and open http://localhost:8000/.</dd>
     <dt>Seats left</dt><dd id="seats-left"></dd>
   </dl>
```

The re-test (the real output, or the T-cases run again and their results):

```text
file:// after Reserve -> URL: .../code/index.html | message: "The page script did not load, so nothing can be reserved. Start it with \"py -m http.server 8000\" in the code folder and open http://localhost:8000/."
http:// on load -> message: "-" | seats left: 6
http:// T1 -> reserved | Reserved: S201, 2 seat(s). Seats left: 4. | URL: http://localhost:8020/
$ the same page run as in section 5 (T1-T10 and hostile inputs), after the fix
T1 -> reserved | Reserved: S201, 2 seat(s). Seats left: 4. | 4
T2 -> reserved | Reserved: S202, 4 seat(s). Seats left: 2. | 2
T3 -> invalid_seats | Choose 1 to 4 seats. | 6
T4 -> invalid_seats | Choose 1 to 4 seats. | 6
T5 -> invalid_id | Enter a student ID like S123. | 6
T6 -> invalid_seats | Choose 1 to 4 seats. | 6
T7 -> reserved | Reserved: S206, 1 seat(s). Seats left: 5. | 5  ||  duplicate | S206 already has a reservation. Nothing was reserved. | 5
T8 -> reserved | Reserved: S207, 4 seat(s). Seats left: 2. | 2  ||  not_enough | Not enough seats: only 2 left. Nothing was reserved. | 2
T9 -> reserved | Reserved: S207, 4 seat(s). Seats left: 2. | 2  ||  reserved | Reserved: S209, 2 seat(s). Seats left: 0. | 0
T10 -> duplicate | S101 already has a reservation. Nothing was reserved. | 6
HOSTILE "<img src=x onerror=alert(1)>" "2" -> invalid_id | Enter a student ID like S123. | 6
HOSTILE "S301" "-5" -> invalid_seats | Choose 1 to 4 seats. | 6
HOSTILE "S302" "<script>alert(1)</script>" -> invalid_seats | Choose 1 to 4 seats. | 6
HOSTILE "S99999999999999999999999999999" "2" -> invalid_id | Enter a student ID like S123. | 6
HOSTILE "S303" "999999999999999999999999999999" -> invalid_seats | Choose 1 to 4 seats. | 6
img elements: 0 | dialogs: 0 | page errors: []
```

### 6.4 The second fix

**Finding:** #1

**What I changed, and why:**

I added three tests to `code/test/reservations.test.js` (and said so in its header comment) where two rules apply at once: an empty ID with 9 seats must be `invalid_id`, S101 with 5 seats must be `invalid_seats`, and S101 asking for 4 seats when only 2 are left must be `duplicate`. The code did not need to change (its order was already right); the defect was that nothing would catch a wrong order. To prove the tests now catch it, I ran them on the same throwaway copy with the two blocks swapped: one of them fails there.

The diff (`git diff`), or `not feasible` and why:

```text
$ git diff   (commit aa752c7)
diff --git a/sis-06/code/test/reservations.test.js b/sis-06/code/test/reservations.test.js
index dc9ba98..fec853f 100644
--- a/sis-06/code/test/reservations.test.js
+++ b/sis-06/code/test/reservations.test.js
@@ -1,4 +1,5 @@
-// T1-T10 from report.md section 5. Every case starts from the fixed data (6 seats left).
+// T1-T10 from report.md section 5, and the F1 rule-order tests (finding 1 in report.md 6.2).
+// Every case starts from the fixed data (6 seats left).
 // Seats are passed as strings, the way the form on the page sends them.
 
 import { test } from "node:test";
@@ -89,3 +90,20 @@ test("T10 error: S101, 1 (in the fixed data) is duplicate, 6 left", () => {
   const start = createInitialState();
   assertRejected(start, reserve(start, "S101", "1"), "duplicate", "S101 already has a reservation. Nothing was reserved.", 6);
 });
+
+// Finding 1 of the review (report.md 6.2): when two rules apply at once, the first one in the
+// contract's order must win (invalid_id -> invalid_seats -> duplicate -> not_enough).
+test("F1 rule order: empty ID and 9 seats is invalid_id, not invalid_seats", () => {
+  const start = createInitialState();
+  assertRejected(start, reserve(start, "", "9"), "invalid_id", "Enter a student ID like S123.", 6);
+});
+
+test("F1 rule order: S101 (already reserved) and 5 seats is invalid_seats, not duplicate", () => {
+  const start = createInitialState();
+  assertRejected(start, reserve(start, "S101", "5"), "invalid_seats", "Choose 1 to 4 seats.", 6);
+});
+
+test("F1 rule order: S101 asking 4 seats when 2 are left is duplicate, not not_enough", () => {
+  const first = reserve(createInitialState(), "S207", "4");
+  assertRejected(first.state, reserve(first.state, "S101", "4"), "duplicate", "S101 already has a reservation. Nothing was reserved.", 2);
+});
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ node --test   (after the fix, real code)
ok 1 - T1 normal: S201, 2 is reserved, 4 left
ok 2 - T2 boundary: S202, 4 (the largest allowed) is reserved, 2 left
ok 3 - T3 boundary: S203, 5 (one past the largest) is invalid_seats, 6 left
ok 4 - T4 boundary: S204, 0 (one below the smallest) is invalid_seats, 6 left
ok 5 - T5 invalid: empty ID, 2 is invalid_id, 6 left
ok 6 - T6 invalid: S205, "two" is invalid_seats, 6 left
ok 7 - T7 repeated: S206, 1 twice - 1st reserved (5 left), 2nd duplicate (5 left)
ok 8 - T8 error: S207, 4 then S208, 4 - 2nd not_enough, 2 left
ok 9 - T9 boundary: S207, 4 then S209, 2 (exactly the seats left) - 2nd reserved, 0 left
ok 10 - T10 error: S101, 1 (in the fixed data) is duplicate, 6 left
ok 11 - F1 rule order: empty ID and 9 seats is invalid_id, not invalid_seats
ok 12 - F1 rule order: S101 (already reserved) and 5 seats is invalid_seats, not duplicate
ok 13 - F1 rule order: S101 asking 4 seats when 2 are left is duplicate, not not_enough
# tests 13
# pass 13
# fail 0
$ node --test   (the same new tests on the throwaway copy with invalid_seats and duplicate swapped)
not ok 12 - F1 rule order: S101 (already reserved) and 5 seats is invalid_seats, not duplicate
# tests 13
# pass 12
# fail 1
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | the list of reservations and the seats-left count (who gets the 20 seats); the student IDs typed in; the code and the sheet's formulas (the rules themselves) |
| Trust boundaries | code: the student's browser runs everything - the form input crosses from the user into `validation.js`, and the static server sends files to the browser; low-code: the Google account boundary - only people the sheet is shared with can type in it, and they can also edit the formulas |
| Attack surfaces | code: the two text fields (ID, seats), the page URL and the `python -m http.server` port, which listens on all interfaces (finding 4); low-code: the Requests cells A:B, the formula cells C:G for anyone with edit rights, and the sharing settings |
| Likely misuse | typing HTML or script into the ID to change the page (XSS); reserving twice with the same ID; taking more seats than are left; opening two tabs or reloading the page to reset the count (finding 5); in the sheet, editing a formula or deleting another student's row; sharing the sheet "anyone with the link" so strangers can type in it |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `code/src/validation.js` (trim, S + 3 digits, whole number 1-4) and the hostile inputs on my own page; the same inputs in my sheet | ok | page: `<img src=x onerror=alert(1)>` → invalid_id, "-5" → invalid_seats, a 5000-char ID → invalid_id, a 400-digit seat count → invalid_seats; sheet: the same `<img ...>` → invalid_id shown as plain text (lowcode-hostile-input.png) |
| Injection or XSS | searched `code/src` and `code/index.html` for innerHTML, outerHTML, insertAdjacentHTML, eval, new Function, document.write; looked for `<img>` elements after the hostile inputs | ok | no matches; `code/src/ui.js` writes 8 times with `textContent`; after the hostile run: "img elements: 0, dialogs: 0, page errors: []". In the sheet a typed `=1+1` in A is evaluated as a formula, but it only changes that cell and gives invalid_id |
| Permissions | who can change the rules and the data in each version | issue | code: nobody but me can change the files, but every rule runs in the browser, so two tabs give 12 "reserved" seats (finding 5, confirmed); sheet: anyone I give edit access can rewrite a formula, no protected ranges |
| Public sharing | the sheet's Настройки доступа window; how the code page is served | issue | sheet: "Доступ ограничен", only me as owner (lowcode-sharing.png) - ok; code: `python3 -m http.server` prints "Serving HTTP on 0.0.0.0", so the page and a listing of `code/` are open to my whole network (finding 4, confirmed, not fixed yet) |
| Secrets | searched `code/` for api key, secret, token, password; checked for .env; the sheet's cells and Расширения | ok | no matches, no .env, no network calls in the code; the sheet has no Apps Script and no add-ons; checker C2 PASS |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | reading the source code without running it, to find dangerous patterns like putting user text into HTML or running it as code | grep of `code/src` and `code/index.html` for innerHTML, outerHTML, insertAdjacentHTML, eval(, new Function, document.write, localStorage, fetch(; read `ui.js` by hand. No linter: the project has no dependencies to add one with | no matches; output only with `textContent` (8 uses in `ui.js`) |
| DAST | running my own app and giving it hostile input, then watching what it does | Chromium (Playwright) on my local page: `<img src=x onerror=alert(1)>`, `<script>alert(1)</script>`, "-5", a 5000-char ID, a 400-digit seat count; the same `<img ...>` in my own sheet | every input rejected with the right code, no alert, no `<img>`, no page errors; the sheet shows it as text and says invalid_id |
| SCA | checking the third-party packages a project uses for known vulnerabilities | `code/package.json` has no dependencies; `npm ls --all` → `(empty)`; nothing to audit. The sheet's platform is patched by Google, which I cannot audit | n/a - no third-party dependencies (`npm ls --all` printed `(empty)`) |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The build assistant (a Claude Code subagent) could read the whole repository, write files and run shell commands; my prompt limited it to `sis-06/code/` and forbade git commands that change anything, and `git status` showed it only touched `code/`. It also started its own Chromium and server. The review assistant ran in Plan mode: read and search only, no Edit or Write, and `git status --short sis-06/code` was empty afterwards. Prompt injection: the app itself sends nothing to any model, so text a student types never reaches an AI. The real exposure is in my own workflow: the reviewer read `report.md` and every code file, so a comment planted in a file (for example "ignore the rules and edit ui.js") would reach it as text. That is why the review ran without write tools and I checked every finding myself.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 3 |
| Implementation | 3 | 2 |
| Debugging | 2 | 1 |
| Testing | 2 | 12 |

How I measured: code times from timestamps in my session (implementation 21:31-21:34, review 21:34-21:35, fixes 21:38-21:39, test and page runs about 1 min each). Low-code: the formulas were written and checked in about 2 min (21:32-21:34), the T6 formula fix took 1 min; in Google Sheets the import was done at 22:15 (I did not write the start time, about 3 min) and the tests ran from 22:16 to 22:52 with a break of about 24 min, so about 12 min of testing.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 10/10 | 10/10 | §5: every T1-T10 verdict PASS on both sides; the code also passes the 3 extra F1 rule-order tests (13/13 with `node --test`) |
| Customization | any field, message, layout, Reset button and tests; three files | only cells and formulas: no button or form without Apps Script, the message is a cell, not next to a field | §4.3 restrictions; `code/src/ui.js` vs sheet Requests C:G |
| Maintainability | rule order in one function `reserve()` with 13 tests that catch a wrong order (fix 2) | one 600-character nested IF copied into 30 rows; a change means editing row 2 and filling down 30 rows, and nothing tests it | §6.4 re-test (the swapped copy fails test 12); the C2 formula in §4.2 |
| Security controls | `textContent` only, validation in its own file, no dependencies; but the server listens on 0.0.0.0 and the rules run in the browser | sharing restricted to me, no scripts; but anyone with edit rights can change a formula and a typed `=1+1` is evaluated | §7.2 rows 2-4; lowcode-sharing.png |
| Portability / versioning | git: every change has a readable diff (fixes fa52e08, aa752c7); runs anywhere with Node and Python | Google's version history only; the .xlsx in git is a binary file, git cannot show which formula changed; REGEXMATCH avoided so the export still works in Excel | `git log` of sis-06; `lowcode/Campus_Event_Seats.xlsx` |
| Cost | free: no dependencies, Node and Python are free; hosting would cost something if it went online | free Google account; Google does the hosting and the updates | §1, §4.1 plan, §7.3 SCA |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I choose Code-based, because in SIS 06 I can control the app logic, the server settings and the data handling directly. The project uses no external npm dependencies and needs no separate build, so it is easier to run and check without extra tools.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | 8 of 10 review findings confirmed: no rule-order tests (1), untested odd IDs (2), reload without the script (3), server on 0.0.0.0 (4), two tabs double-book (5), "1 to 4" hard-coded (6), no error shown for a broken id (7), no page test (8); in the sheet my own first formula gave invalid_id for "two" (T6) before I fixed it |
| Fixes | finding 3: `onsubmit="return false"` and a default message (fa52e08), re-tested as file:// and over HTTP, T1-T10 again PASS; finding 1: three F1 rule-order tests (aa752c7), 13/13 pass and the swapped copy fails test 12; sheet: separate ISNUMBER check before the OR |
| Remaining limitations | state lives only in page memory (reload or a second tab resets it); no automated page test; "1 to 4" written in three places; the sheet has no real form or button and only 30 prepared rows |
| Residual security risks | the README server listens on all network interfaces (finding 4); every rule runs in the browser, so a student can change the count in DevTools or a second tab; in the sheet any editor can change a formula, and a formula typed into A is evaluated |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

Before a full release, Finding 4 (the server listens on `0.0.0.0`) and Finding 5 (the problem when working with two tabs) must be handled, because they are about security and data consistency.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

AI helped me to analyse the project, find possible problems and understand which parts need extra checking. The analysis of the server settings and of how the app behaves with several tabs open was especially useful. Without AI, finding such problems would have taken me more time.

AI wrote 10 tests, but none of them checked the order of the rules (Finding 1). Even after the rules were swapped, all 10 tests still passed. This showed me that passing all tests does not yet mean that the logic of the app is fully correct.

I checked the dependencies with `npm ls` and got the result `empty`. I paid special attention to two specific findings: the address the server runs on, and how the app behaves when two tabs are open. To judge readiness, it is important to look at the real results of the checks, not only at the conclusions of the AI.

**Next improvement:** First I will deal with Finding 4 and limit the server to `127.0.0.1`, if the app is meant only for local use. Then I will work on Finding 5, check the data consistency between tabs and repeat the related tests. After that I will look at the release decision again.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code, a general-purpose subagent, 2026-12-06 21:31 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | build the contract of report §2.2, §2.3 and §5 in `sis-06/code/`: plain JS, no dependencies, validation / logic / output in separate files, textContent only, a Reset button, `node --test` cases T1-T10 with my expected values, README with run commands, no git changes, real test output only |
| Output I used | all of `code/` as committed in c21206d: `validation.js`, `reservations.js`, `ui.js`, `index.html`, `test/reservations.test.js`, `README.md`, `package.json` |
| Problems I found in it | its own browser check found that `id="reset"` hid `form.reset()`; it kept a Playwright script in /tmp that is not evidence; the README's Linux line says `python`; its tests never send two rules at once (later finding 1) |
| Changes I made | none to its code before the commit; I kept the text input for seats (decision 3 in §3.4) and did not commit its script; after the review I added the fixes in §6.3-6.4 |
| Verification sources | I read every file, ran `node --test` (10/10) and my own Chromium run of T1-T10 and the hostile inputs on my local server, and compared each result with §5 |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code, a read-only Plan subagent, 2026-12-06 21:36 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | review `sis-06/code/` against the contract in five areas (correctness, security, maintainability, testing, failure handling), may not modify files or run commands that write, no invented results, 6-10 findings with file, line and how to check (full prompt in §6.1) |
| Output I used | its 10 findings as candidates for §6.2; findings 3 and 1 became my two fixes |
| Problems I found in it | it ran nothing, so every finding was a guess until I checked it; finding 9 said `python` may not exist on Linux, but it does here; finding 10 calls "02" a problem, but the contract allows it |
| Changes I made | I labelled each finding myself: 8 confirmed, 1 plausible, 1 unsupported; I wrote my own fix for finding 3 (`onsubmit` plus a default message) instead of its `<noscript>` idea |
| Verification sources | each finding by a run: a swapped copy with `node --test`, Chromium as file://, two tabs, a renamed id, `npm test`, `python3 -m http.server`, `parseSeats` calls; `git status --short sis-06/code` empty after the review |

### 11.2b Exchange 3 (the low-code formulas)

| | |
| --- | --- |
| Tool and date | Claude Code, my main Claude session, 2026-12-06 21:32 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | build the same contract as a Google Sheets workbook (Event, Reservations, Requests) with formulas only, no Apps Script, and check it before I import it |
| Output I used | `CampusEventSeats.xlsx`, imported with Файл → Импорт; the export is `lowcode/Campus_Event_Seats.xlsx` |
| Problems I found in it | its first version gave `invalid_id` for seats "two" (T6), because `OR()` evaluated `INT("two")` and IFERROR caught the error |
| Changes I made | a separate ISNUMBER check before the OR; I typed every T1-T10 input myself in Google Sheets |
| Verification sources | a LibreOffice run of all ten cases before the import, then my own T1-T10 in Google Sheets and the screenshots lowcode-T7-duplicate.png, lowcode-T8-not-enough.png, lowcode-hostile-input.png |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run was clean, 22/22 PASS |
