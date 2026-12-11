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
| My reviewer's GitHub username (reviews my PR) | Ismatulla607 |
| The classmate whose PR I review (GitHub username) | Ismatulla607 |
| AI chat for Parts 7–8 (tool) | ChatGPT (free plan, chatgpt.com) |
| Its exact model (with its version, or `not displayed`) | not displayed |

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
| Status (board column or open / closed) | In Progress on board "Week 13", open | In Progress on board "Week 13", open |
| Linked to | #21 (it says Related to #20) | Related to #20 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
The project board "Week 13" (Todo / In Progress / Done). Both se-practice #20 and #21 are in the In Progress column, assigned to Serdarishe. Todo and Done are empty.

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
| 4ad4d09 | Drop the split-booking advice from the 121-minute message (#20) | #20 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| src/availability.js | only the `too_long` line in `messageFor`: the message now says the entered duration, the 120-minute limit and what to do (the split advice was removed after review) | #20 |
| src/availability.test.js | T5 expects the new message; new tests C3 (121 is `too_long`, message names 121 and 120, no "split") and C2 (120 still `available`) | #20, #21 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | invalid_time - Enter a duration from 1 to 120 minutes. | invalid_time - Enter a duration from 1 to 120 minutes. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | `available` | available - Room A-101 is available 11:30-13:30. | available - Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, with the new message | too_long - A booking can last at most 120 minutes. | too_long - 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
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
$ git checkout fix/duration-feedback   (at 4ad4d09, after the review fix)
$ cd week-13/app && npm test
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 .../se-practice/week-13/app

 ✓ src/booking.test.js (26 tests) 7ms
 ✓ src/explain.test.js (11 tests) 110ms
 ✓ src/availability.test.js (17 tests) 6ms

 Test Files  3 passed (3)
      Tests  54 passed (54)
   Start at  01:08:14
   Duration  729ms (transform 79ms, setup 0ms, collect 104ms, tests 123ms, environment 0ms, prepare 152ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
`before.png`: the page on the baseline (803f57c) with now 09:00, start 11:30, duration 121: Unavailable, reasonCode `too_long`, message "A booking can last at most 120 minutes." `after.png`: the same request on fix/duration-feedback (4ad4d09, after the review): still Unavailable and `too_long`, the message is now "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less." Bookings B1 and B2 are the same in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Serdarishe/se-practice/pull/22 |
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
| Reviewer (GitHub username) | Ismatulla607 |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | Does splitting the request into two bookings guarantee that both time slots will be available? The advice could be misleading without separate availability checks. (availability.js, line 30) | You are right, splitting does not guarantee both slots are free. I removed the split advice in 4ad4d09, now the message only says "Choose 120 minutes or less." and the C3 test checks there is no "split". | yes: commit 4ad4d09 removed "or split it into two bookings" from the message, T5 and C3 updated, C3 now also checks the message has no "split" |
| 2 | The C2 and C3 tests look correct. Is there an existing C7 test confirming that bookings remain unchanged after availability checks? (availability.test.js, line 100) | Yes, T8 in availability.test.js runs T1-T7 (T5 is 121 min) and then checks bookings are still exactly B1 and B2. So C7 is covered, no change. | no: T8 already checks that B1 and B2 stay the same after all cases, including 121 min |

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->
First approval (on b522667): "The change is focused, the booking rules remain unchanged, and the regression tests cover the required duration boundary."
Second approval, after my fix (on 4ad4d09): "Both review comments have been addressed. The misleading splitting advice was removed, and the change preserves the booking rules."

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/Ismatulla607/se-practice/pull/17 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | toContain('120') is weak, it pass if 120 is anywhere in text. Why not check the full message? (week13-duration.test.ts) | The test also checks the entered duration, reason code and corrective advice. I avoided exact string matching so minor wording changes do not break the test. However, checking the limit phrase directly would make it stronger. | no: he kept toContain on purpose, so small wording changes do not break the test, but agreed a direct check of the limit phrase would be stronger |
| 2 | bookings is Object.freeze in contract.ts, so it can never change. What does this C7 test really catch? (week13-duration.test.ts, C7 test) | C7 verifies the contract that availability checks must not change existing bookings. Object.freeze protects the current implementation, while the regression test protects this behaviour against future refactoring. | no: C7 stays as a guard for future refactoring, Object.freeze only protects the current code |

**Decision:** approve

<!-- My justification, as I wrote it on the PR. Write below this line -->
Only the too_long message changed, reason code is same and C2/C3 tests pass, so I approve.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
--- message 1 (the diff was pasted after the prompt) ---
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

Attached diff (evidence/fix.diff):

diff --git a/week-13/app/src/availability.js b/week-13/app/src/availability.js
index a2bd0e7..e04d00c 100644
--- a/week-13/app/src/availability.js
+++ b/week-13/app/src/availability.js
@@ -26,7 +26,8 @@ function toMinutes(bookings) {
 function messageFor(reasonCode, request) {
   switch (reasonCode) {
     case 'past_time':    return 'Choose a start time later than now (' + formatTime(request.now) + ').';
-    case 'too_long':     return 'A booking can last at most 120 minutes.';
+    case 'too_long':     return (request.end - request.start) + ' minutes is too long: a booking can last at most 120 minutes. '
+                          + 'Choose 120 minutes or less, or split it into two bookings.';
     case 'room_blocked': return ROOM_NAME + ' is blocked.';
     case 'overlap': {
       const hit = checkBooking(request).booking;
diff --git a/week-13/app/src/availability.test.js b/week-13/app/src/availability.test.js
index 3c9142e..0ba801b 100644
--- a/week-13/app/src/availability.test.js
+++ b/week-13/app/src/availability.test.js
@@ -41,7 +41,10 @@ describe('T1-T8: the eight cases of README 3.5 (now 09:00, B1 10:00-11:00, B2 14
   });
 
   test('T5 SC2 SC6: 11:30 + 121 min -> validation error, too_long', () => {
-    expect(CASES.T5()).toEqual({ isAvailable: false, reasonCode: 'too_long', message: 'A booking can last at most 120 minutes.' });
+    expect(CASES.T5()).toEqual({
+      isAvailable: false, reasonCode: 'too_long',
+      message: '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.',
+    });
   });
 
   test('T6 SC1 SC6: 08:00 + 30 min at 09:00 -> validation error, past_time', () => {
@@ -92,3 +95,18 @@ describe('Rule order and rule 1 details (README 3.3)', () => {
     expect(checkAvailability({ start: '11:30', durationMinutes: '60', roomBlocked: true, now: NOW }).reasonCode).toBe('room_blocked');
   });
 });
+
+describe('Week 13 regression: the 121-minute message (C2, C3)', () => {
+  test('C3: 121 minutes is too_long and says the limit', () => {
+    const r = check('11:30', 121);
+    expect(r.reasonCode).toBe('too_long');
+    expect(r.isAvailable).toBe(false);
+    expect(r.message).toContain('121 minutes');            // what was entered
+    expect(r.message).toContain('at most 120 minutes');    // the limit
+    expect(r.message).toContain('Choose 120 minutes or less'); // what to do
+  });
+
+  test('C2: 120 minutes is still available (the limit itself is allowed)', () => {
+    expect(check('11:30', 120)).toEqual({ isAvailable: true, reasonCode: 'available', message: 'Room A-101 is available 11:30-13:30.' });
+  });
+});

--- message 2 (same chat, after the first answer) ---
Stay in read-only mode, do not modify any file. Each of the three reviewers (security, performance, tests) must give at least one finding, even if it is only low severity. For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

The answer, unedited:

```text
--- answer 1 ---
Pull Request Review
Read-only review completed
 3 independent review passes


Reviewed evidence/fix.diff three times from the perspectives of security, performance, and test quality.

No files were modified.
1. Security reviewer
No findings
Area	Result
Permissions	No permission changes introduced.
Secrets	No credentials, tokens, or sensitive information exposed.
Input validation	No new direct input-processing or execution functionality.
Injection risks	No apparent SQL, command, or code injection vulnerability.
Information disclosure	No apparent sensitive information disclosure.
Evidence:
- availability.js, line 29: The new message uses arithmetic subtraction between request.end and request.start.
- The result is used in a user-facing message, not executed as code.
- No authentication, authorization, or access-control logic is changed.
Conclusion: No actionable security vulnerabilities identified in the supplied diff.
2. Performance reviewer
No findings
Area	Result
Unnecessary loops	None introduced.
Expensive operations	None introduced.
Memory usage	No meaningful increase.
Algorithmic complexity	No change.
Performance regressions	None identified.
Evidence:
- availability.js, lines 29–30: Only a subtraction and string concatenation are added.
- No additional database calls, network requests, or iterations are introduced.
- The change affects only the error-message generation for too_long.
Conclusion: The change has negligible computational overhead and introduces no identifiable performance regression.
3. Test reviewer
1 low-severity observation
Finding T1 — Limited coverage of dynamically calculated duration
Low
File: week-13/app/src/availability.test.js

Location: Lines 98–108 (new regression tests).

Evidence:

The new regression test checks the 121-minute case:
const r = check('11:30', 121);
expect(r.message).toContain('121 minutes');
It also checks that 120 minutes remains valid.

However, the test suite does not explicitly verify the displayed duration for other invalid booking lengths, such as 122 or 180 minutes.

The implementation calculates the displayed duration dynamically:
(request.end - request.start) + ' minutes is too long...'
A regression affecting duration calculation for other values could therefore escape the current tests.

Recommendation: Add a parameterized test covering multiple durations above the 120-minute limit.

This is a coverage improvement, not a confirmed functional defect.
Final review summary
0
High findings
0
Medium findings
1
Low observations
Reviewer	Result
Security	No findings
Performance	No findings
Testing	1 low-severity observation
Overall verdict: Approve with a minor testing recommendation.

The implementation appears straightforward and does not introduce an identifiable security or performance problem. The new tests verify the main requirement: 121 minutes is rejected while exactly 120 minutes remains allowed.

The only suggested improvement is broader coverage of dynamically calculated error messages.

Review performed in read-only mode. No files were changed.

--- answer 2 ---
Pull Request Review — Second Pass
Read-only mode
 3 reviewers · 3 findings


Each reviewer provides at least one finding. These are conservative review observations; not all represent confirmed defects.
1. Security reviewer
Low severity
 Finding SEC-01: No explicit validation of calculated duration before displaying it
- File: week-13/app/src/availability.js
- Line: 29
- Evidence:
(request.end - request.start) + ' minutes is too long...'
The message directly displays the result of subtracting two request values.

There is no explicit validation in this expression that the calculated result is a finite, non-negative number.

If upstream validation ever permits malformed or unexpected values to reach messageFor, the resulting message could contain misleading values such as NaN minutes.

- Recommendation: Ensure upstream validation guarantees valid numeric start and end values before generating the message.

Risk: Potentially misleading user-facing output. No direct security exploit is demonstrated by this diff.
2. Performance reviewer
Low severity
 Finding PERF-01: Repeated duration calculation
- File: week-13/app/src/availability.js
- Line: 29
- Evidence:
(request.end - request.start)
The duration is calculated directly inside string construction.

Although the current implementation performs only one subtraction, duration calculation could be repeated elsewhere in the availability logic.

- Recommendation: Consider calculating the duration once and reusing a validated duration value if it is already available in the request-processing flow.

Risk: Minor maintainability and potential redundant-computation concern. No measurable performance regression is established.
3. Test reviewer
Low severity
 Finding TEST-01: Missing malformed-duration test
- File: week-13/app/src/availability.test.js
- Lines: 98–108
- Evidence:
The regression tests cover:
const r = check('11:30', 121);
and:
expect(check('11:30', 120)).toEqual({
  isAvailable: true,
  reasonCode: 'available',
  message: 'Room A-101 is available 11:30-13:30.'
});
However, the new tests do not cover malformed duration inputs, such as:
- NaN
- Infinity
- Negative duration
- Non-numeric strings
Consequently, the tests do not establish how the updated error-message behavior handles invalid duration values.

- Recommendation: Add boundary and invalid-input tests to verify that malformed durations are rejected consistently.

Risk: Potential input-validation regression could remain undetected.
Final review summary
Reviewer	Finding	Severity
Security	SEC-01: Unvalidated calculated duration in message	Low
Performance	PERF-01: Duration calculation reuse	Low
Tests	TEST-01: Missing malformed-duration coverage	Low
Final verdict
Approve with recommendations
- 0 high-severity findings
- 0 medium-severity findings
- 3 low-severity findings
All three reviewers identified at least one improvement opportunity.

Execution mode: Read-only. No files modified.
Note: These findings are based strictly on the supplied diff. The surrounding implementation was not available for verification, so the security and performance observations should not be interpreted as confirmed vulnerabilities or regressions.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| tests | T1 (answer 1): no test for other durations over 120 (122, 180), the number in the message is computed | src/availability.test.js:98-108 | low | confirmed | I searched all test files: no check with a duration over 121. By hand 122 and 180 give too_long and "122 minutes is too long..." so code is ok, only test is missing |
| security | SEC-01: the computed duration is not validated, message could show "NaN minutes" | src/availability.js:29 | low | unsupported | I ran checkAvailability with NaN, Infinity, -5, 'abc', '' and 30.5: all stop in validation.js as invalid_time, never reach the too_long message |
| performance | PERF-01: duration is calculated again for the message | src/availability.js:29 | low | confirmed | end - start is in booking.js:12 (limit check) and again in availability.js:29 (message). True, but one subtraction only for too_long, no real slowdown |
| tests | TEST-01: new tests do not cover malformed durations (NaN, Infinity, negative, text) | src/availability.test.js:98-108 | low | unsupported | test R4 at availability.test.js:80 already checks 30.5, 'abc', '' and -5 are invalid_time; the AI saw only the diff. NaN and Infinity I checked by hand, also invalid_time |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files (week-13/app): AGENTS.md, README.md, index.html, package.json, package-lock.json, .gitignore, src/availability.js, src/availability.test.js, src/booking.js, src/booking.test.js, src/explain.js, src/explain.test.js, src/main.js, src/validation.js
Test command: npm test (runs vitest run), from week-13/app after npm install
```

The answer, unedited:

```text
Below is a bounded task specification ready to give to a background coding agent. It includes a strict 121-minute time limit, restricted permissions, three-pass review, and explicit human approval requirements.
Background Agent Task: 121-Minute Validation Test
1. Objective
Perform a controlled, 121-minute validation test of the project in week-13/app.

Inspect the repository, identify a limited number of actionable issues, make focused corrections where justified, and run the available local tests.

The final deliverables must include:
1. A complete Git diff of all changes.
2. Actual local test output.
3. A reviewable pull request (PR) description.
4. A summary of findings, changes, and remaining risks.
This is a validation exercise, not an unrestricted refactoring task.
2. Time Limit
- Maximum execution time: 121 minutes.
- Start the timer when repository inspection begins.
- Do not extend the deadline automatically.
- Stop all work when the time limit expires.
- Reserve the final 15 minutes for testing, reviewing the diff, and preparing deliverables.
- If the task cannot be completed within the limit, report the unfinished work honestly.
3. Git Isolation
- Create a dedicated feature branch before making any changes.
- Suggested branch name: test/121-minute-validation.
- Do not work directly on main, master, or another shared branch.
- Do not merge the feature branch.
- Do not push changes to a remote repository.
- Preserve the original working tree and unrelated changes.
- Do not overwrite existing user modifications.
4. Project Scope
Work exclusively within:

week-13/app

The available project files are:
- AGENTS.md
- README.md
- index.html
- package.json
- package-lock.json
- .gitignore
- src/availability.js
- src/availability.test.js
- src/booking.js
- src/booking.test.js
- src/explain.js
- src/explain.test.js
- src/main.js
- src/validation.js
Read AGENTS.md and README.md before editing.
5. Permitted Operations
The agent is authorized to perform ONLY:
1. Repository and source-code inspection.
2. Reading existing documentation and configuration.
3. Focused edits to relevant project files.
4. Adding or modifying focused local tests.
5. Running local tests.
6. Inspecting Git status and generating a diff.
7. Preparing a PR description for human review.
Dependency setup
The prescribed test command assumes dependencies have been installed.
- Reuse existing installed dependencies where available.
- Do not modify dependency versions or package manifests.
- If dependencies are missing, report that installation is required and request authorization before performing network-dependent installation.
6. Strictly Prohibited Operations
The agent MUST NOT:
- Deploy to any environment.
- Publish or release the application.
- Merge any branch or pull request.
- Push commits to a remote repository.
- Modify production systems or databases.
- Access external APIs or services.
- Use real customer, booking, payment, or personal information.
- Send emails, notifications, or external requests.
- Introduce real credentials, tokens, or secrets.
- Install additional packages without authorization.
- Perform broad refactoring or unrelated cleanup.
- Modify files outside the specified project scope.
- Delete existing project functionality merely to make tests pass.
7. Test Data Requirements
Use fictional test data exclusively.

All test scenarios must use invented names, identifiers, dates, booking references, and other values.

Do not use:
- Real customer records.
- Real payment details.
- Actual booking identifiers.
- Personal information.
- Production credentials.
Keep test data local and deterministic.
8. Execution Plan
Phase 1 — Initial inspection
- Read project instructions.
- Inspect repository structure and Git status.
- Understand the existing availability, booking, explanation, and validation modules.
- Identify existing test coverage.
- Establish the baseline where dependencies are available.
Phase 2 — Focused validation
Inspect the following areas:
- Availability calculation and edge cases.
- Booking validation and invalid inputs.
- Explanation generation and output consistency.
- Input validation, including missing and malformed values.
- Potential regressions between modules.
- Existing tests that may be incomplete or too weak.
Prioritize reproducible defects over stylistic improvements.
Phase 3 — Focused corrections
- Fix only issues supported by code evidence.
- Keep changes small and easy to review.
- Add regression tests for confirmed defects.
- Preserve existing interfaces unless a change is necessary and justified.
- Avoid unnecessary dependencies.
Phase 4 — Local testing
Run the following command from week-13/app:

npm test

This executes:

vitest run

Report:
- Exact command executed.
- Number of tests passed.
- Number of tests failed.
- Any skipped tests.
- Relevant error output.
- Whether the test suite completed successfully.
Never fabricate successful test results.
Phase 5 — Final review
Perform three independent review passes:
1. Security reviewer: Check input risks, validation gaps, permissions, and accidental exposure of secrets.
2. Performance reviewer: Check unnecessary computation, duplicated work, and possible regressions.
3. Test reviewer: Check missing edge cases, weak assertions, and insufficient regression coverage.
For every finding, provide:
- File name.
- Line number.
- Severity: high, medium, or low.
- Evidence.
- Recommended correction.
Inspect the final Git diff and confirm that every changed file is within the authorized scope.
9. Required Deliverables
Return the following:
A. Executive summary
- What was inspected.
- What issues were identified.
- What was changed.
- What remains unresolved.
B. Git diff
Provide the complete unified diff of all modifications.
C. Test results
Provide actual npm test output and a concise interpretation.
D. Three-reviewer report
Provide separate security, performance, and test-review findings.
E. PR description
Prepare a reviewable PR description containing:
- Title.
- Summary.
- Problem statement.
- Changes made.
- Testing performed.
- Risks and limitations.
- Files modified.
- Outstanding issues.
Do not create or merge an actual PR.
10. Human Approval Gate
Human approval is mandatory before any merge.

The agent must stop after producing the deliverables.

The final status must explicitly state:
- Feature branch remains isolated.
- No remote push was performed.
- No merge was performed.
- No deployment was performed.
- Changes are awaiting human review and approval.
The agent must not interpret silence, elapsed time, or successful tests as permission to merge or deploy.
11. Completion Criteria
The validation test is complete when:
- The 121-minute limit has been respected.
- All work is confined to the authorized scope.
- Any changes are focused and documented.
- Local test results are reported accurately.
- Three independent review perspectives are documented.
- A complete diff is provided.
- A reviewable PR description is prepared.
- Human approval remains the final prerequisite for merging.
Final operating principle: Inspect carefully, change minimally, test honestly, document completely, and never deploy or merge.




Recommendation: Keep the agent in a local-only execution environment with no deployment credentials or remote-write permissions. This makes the human approval gate enforceable rather than merely procedural.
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
| Issue is clear and linked to the PR | yes | #20 (message) and #21 (test) have current / expected behaviour, AC2 and AC6, assignee, label; #21 says Related to #20; PR #22 description names #20 and #21, commits say (#20) and (#21) |
| Diff is focused; no secrets or unrelated changes | yes | evidence/fix.diff: 2 files, both in week-13/app/src (availability.js: 1 message line, availability.test.js); no .env or key; checker D1 and A4 PASS; booking.js and validation.js not touched |
| Required tests pass and evidence is visible | yes | npm test on 4ad4d09: 3 files, 54 passed, 0 failed (5.2); C1-C7 7/7 PASS with the same reason codes before and after (5.1); before.png and after.png in the PR |
| Reviewer questions are answered | yes | both comments of Ismatulla607 have my reply on PR #22; comment 1 was right and fixed in 4ad4d09, comment 2 answered with T8 (7.1, pr-review.png) |
| Human reviewer approves before merge | yes | Ismatulla607 approved on b522667 and again on 4ad4d09 (the last commit) before the merge; I did not approve my own PR (pr-approval.png) |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | 9c76fd3 (Merge pull request #22 from Serdarishe/fix/duration-feedback), merged into week-13 on 2026-12-12; #20 and #21 closed by hand with "Fixed in #22" |
| Blocker and next step (if NO MERGE) | none - all five gates are yes |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   9c76fd3 Merge pull request #22 from Serdarishe/fix/duration-feedback
|\  
| * 4ad4d09 Drop the split-booking advice from the 121-minute message (#20)
| * b522667 Add C3 regression test for 121 minutes (#21)
| * a29806e Explain the 120-minute limit for long requests (#20)
* | 2804ba9 week-13: background-agent task spec (9.2)
* | 9389b07 week-13: worksheet sections 1-6, before/after screenshots and fix.diff
|/  
* 803f57c week-13: baseline with README and .gitignore
* 897b95b week-13: bring the week-12 app over and add the lab files
* 16d396b readme
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #20, #21 |
| Branch | fix/duration-feedback (from week-13 at 803f57c) |
| Commit IDs | a29806e (#20), b522667 (#21), 4ad4d09 (#20, after review); merge 9c76fd3 |
| Pull request | #22 https://github.com/Serdarishe/se-practice/pull/22 (fix/duration-feedback -> week-13) |
| Reviewer | Ismatulla607 (2 comments, approved twice, last on 4ad4d09) |
| Test result | npm test 54 passed / 0 failed; C1-C7 7/7 PASS, reason codes unchanged |
| Final merge status | MERGED into week-13 (9c76fd3), issues #20 and #21 closed |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run is clean |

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
My friend saw that the advice to split the booking in two does not guarantee that both slots are free. I agreed and removed it in 4ad4d09, then he approved my PR again. He also asked about C7, I explained that T8 already covers it. ChatGPT first found only one problem. Then it gave SEC-01 and TEST-01, but after checking these problems do not exist: it looked only at the diff and did not see validation.js and test R4. In part 8 it thought 121 minutes is a time limit for the agent. In my friend's PR I saw that toContain('120') is a weak check, and asked about C7 with a frozen array. Without the review, wrong advice could get into week-13. ChatGPT must be checked, and nobody should approve his own PR.
