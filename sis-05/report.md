# SIS #05 — Report

**Name:** Serdar Dundar (24B031016)
**Group:** CSCI-2208
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker - a page that says if the fictional room A-101 is free for a start time and a duration |
| Language and stack | JavaScript (ES modules), Vite 6 page, Vitest 3.2.7 tests, Node 22 |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus: my own code as it is now (the week-12 app folder), copied unchanged; nothing from my Week 10 or 11 worksheet |
| Baseline commit — the project brought in unchanged (§3 of the README) | 7482d56 (`sis-05: baseline project, unchanged`) |
| Assistant (tool) | Claude Code (my Claude session and its subagents; the risk review in a read-only Plan subagent) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Claude cloud session (Linux, Node v22, npm), Playwright Chromium for the page |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `index.html` (the page) loads `src/main.js` (form submit handler) |
| Modules | `src/availability.js` (`checkAvailability`, fixed data A-101, B1, B2, messages); `src/validation.js` (`validateRequest`, HH:MM and duration parsing, rule 1); `src/booking.js` (`checkBooking`, `availabilityReason`, `canBook`, rules 2-6); `src/explain.js` (Week 11 explanation with a mock adapter, not imported by the page); `src/main.js` (UI only) |
| Dependencies (and where they are declared) | only devDependencies in `package.json`: vite ^6.4.5, vitest ^3.2.7; exact versions in `package-lock.json`; no runtime dependencies |
| Tests | `src/booking.test.js` (26), `src/availability.test.js` (15), `src/explain.test.js` (11): Vitest, 52 tests |
| Build / run scripts | `package.json` scripts: `dev` (vite), `build` (vite build), `preview` (vite preview), `test` (vitest run); no `lint` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm test` | test | yes | pass | 3 files, 52 tests passed (§2.3), on a clean copy after `npm ci` |
| `npm run lint` | lint | no | missing | `npm error Missing script: "lint"`; no ESLint or other linter in the project |
| `npx tsc --noEmit` | type | no | missing | no TypeScript and no tsconfig, plain JavaScript; not run |
| `npm run build` | build | yes | pass | `vite v6.4.5 building for production... ✓ 7 modules transformed ... ✓ built in 141ms` on a clean copy |
| `npm run dev` | run | yes | pass | `VITE v6.4.5 ready in 142 ms`, `curl http://localhost:5197/` gave 200 |
| `npm audit` | test | yes | fail | `3 vulnerabilities (1 moderate, 2 critical)` in vitest's `@vitest/mocker` and `tinypool` |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
$ npm ci && npm test      (a clean copy of the baseline project)
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /home/claude/work/clean

 ✓ src/booking.test.js (26 tests) 11ms
 ✓ src/explain.test.js (11 tests) 110ms
 ✓ src/availability.test.js (15 tests) 6ms

 Test Files  3 passed (3)
      Tests  52 passed (52)
   Start at  17:40:27
   Duration  804ms (transform 53ms, setup 0ms, collect 86ms, tests 128ms, environment 0ms, prepare 180ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | No lint or type check: nothing catches an unused variable or a typo before the tests | `npm run lint` → `npm error Missing script: "lint"`; `package.json` has only `dev`, `build`, `preview`, `test` | fact |
| 2 | No `.gitignore`: installed or built files can be committed by mistake | `ls -a` in project/ and the repo root show no `.gitignore`; after `npm ci`, `git status --short` shows `?? node_modules/` | fact |
| 3 | The page never uses the real clock: "Current time" is fixed to 09:00 | `index.html` line 50 `value="09:00"`; at 17:42 the page said "Available - Room A-101 is available 11:30-12:30." | fact |
| 4 | Dev dependency with known vulnerabilities | `npm audit` → `3 vulnerabilities (1 moderate, 2 critical)` in vitest 3.2.7 (`@vitest/mocker`, `tinypool`) | fact |
| 5 | `src/explain.js` (204 lines) is not used by the page, only by its own tests | `grep -rn "explain" src/main.js index.html` finds nothing; only `src/explain.test.js` imports it | fact |
| 6 | No CI: nothing runs `npm test` on a push | there is no `.github/workflows` folder in the repository | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | All existing tests pass | `npm test` → all test files pass (52 at the baseline) |
| AC2 | 11:30 for 60 min with now 09:00 is `available`, "Room A-101 is available 11:30-12:30." | test `T1` in `src/availability.test.js` |
| AC3 | Touching a booking is allowed, overlapping is not | tests `T7` (13:00 + 60 → available) and `T2` (10:30 + 60 → overlap) |
| AC4 | A check never changes the bookings B1 and B2 | test `T8` in `src/availability.test.js`; `FIXED_BOOKINGS` is frozen |
| AC5 | The page builds and shows results only with `textContent` | `npm run build` passes; `grep -c innerHTML src/main.js index.html` gives 0 |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | improved: the old file described the Week 10 contract (start and END, AC1-AC6, only `booking.js`, "Edit any file"); I rewrote it for the code as it is now (start + duration, 4 modules, 6 reason codes) and added the four forbidden actions |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | not sure, I pasted it: Claude Code loads CLAUDE.md by itself, not AGENTS.md, so every prompt said "Read project/AGENTS.md first" (§5.1) |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` (lines 6-10) |
| Architecture | `## Architecture` - a table of the 7 files and the six reason codes |
| Setup | `## Setup` - Node 20+, `npm ci`, `npm run dev` |
| Safe commands | `## Safe commands` - a table of 7 commands, all exist in package.json or npm/git; notes that there is no lint |
| Coding conventions | `## Coding conventions` - pure rules, no innerHTML, exact codes |
| Test expectations | `## Test expectations` - npm test must pass, a failing test first, test names start with the risk ID |
| Forbidden actions | `## Forbidden actions` - never commit secrets, never deploy, never run destructive commands, never change dependencies without review, no own merge |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

The way a reason becomes text is spread over files as conditionals. `src/booking.js` lines 22-28 map a rule to a code (`REASON_BY_RULE`), `src/availability.js` lines 25-38 turn the code into a message with a `switch` (`messageFor`), and the overlap case calls `checkBooking` a second time to find the booking. The number 120 is also written in `booking.js` line 12, `availability.js` line 29 and `validation.js` line 54. To add a seventh rule I would have to edit three files and keep their order the same by hand.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

Strategy: one object per rule, for example `{ code: 'too_long', test(request), message(request) }`, kept in an ordered list. `checkBooking` would loop over the list and stop at the first rule that fails, and `messageFor` would ask the same object for its text. That puts each rule, its code and its message in one place, so a new rule is one new object instead of edits in three files.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

The contract fixes six reason codes in a fixed order, and each branch is one line. A Strategy list would add a layer and change `checkBooking`, which 26 tests in `booking.test.js` and 15 in `availability.test.js` depend on, only to make a change easier that the contract does not plan. It would make the code longer, not simpler. The real cost here is the repeated 120 (risk R3), and a shared constant fixes that without a pattern. So I keep the structure as it is:

    before = after (no refactoring)
    main.js -> availability.js: checkAvailability()
                 -> validation.js: validateRequest()          rule 1  invalid_time
                 -> booking.js: availabilityReason()
                      -> checkBooking()                       rules 2-5 in order
                 -> messageFor(reasonCode)                    switch, one line per code

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
$ npm test

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /home/claude/se-practice/sis-05/project

 ✓ src/booking.test.js (26 tests) 7ms
 ✓ src/explain.test.js (11 tests) 111ms
 ✓ src/availability.test.js (15 tests) 6ms

 Test Files  3 passed (3)
      Tests  52 passed (52)
   Start at  17:42:27
   Duration  812ms (transform 99ms, setup 0ms, collect 110ms, tests 124ms, environment 0ms, prepare 162ms)

$ npm run build
transforming...
✓ 7 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                3.61 kB │ gzip: 1.47 kB
dist/assets/index-o1c_lWBh.js  4.19 kB │ gzip: 1.81 kB
✓ built in 108ms
$ grep -c innerHTML src/main.js index.html
src/main.js:0
index.html:0
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

I ran the review in a Claude Code **Plan** subagent: it has no Edit, Write or NotebookEdit tool, only reading tools and a shell, and the prompt forbids any command that writes. It was given the path to `project/` and told to read `project/AGENTS.md` first. Its tool log showed only `find`, `cat`, `ls`, `grep` and `sed -n`. Before the review `git status --short sis-05` was empty, and after it was empty too (16:49, 2026-12-02). node_modules was not installed at that time. (My cloud work folder was reset before I pushed, so I rebuilt the branch from the same steps on 2026-12-06 and ran every command again; the review itself was not repeated, its prompt and answer are below.)

What you sent, exactly:

```text
You are reviewing my small project in /home/claude/se-practice/sis-05/project (plain JavaScript, Vite page, Vitest tests). Read project/AGENTS.md first, then the files.

This is a READ-ONLY review. Do not modify, create, move or delete any file. Do not run npm install, npm audit fix, git commands that change anything, or any command that writes files. You may read files and list folders. Do not run the tests and do not invent test results or command output: if a finding needs a run to be sure, say "needs a run" and name the command.

Propose the risks you see in this project, in these categories: correctness, maintainability, security, dependency, agent operations. For each risk give: a short title, the category, the file and line (or the missing check), why it is a risk (cause, what can happen, what it costs), and how I can check it myself. Give 8 to 10 risks, most important first. Say clearly when something is only a guess. Reply in plain text, no code fences, no lines starting with "#".
```

The answer, pasted unedited:

```text
Risk review of sis-05/project (read-only)

I read every file in the project: AGENTS.md, README.md, package.json, package-lock.json, index.html, src/*.js and src/*.test.js. I did not run anything that writes, and I did not run the tests. node_modules is not installed, so every "needs a run" check below also needs "npm ci" first. Here are 10 risks, most important first.

1. No .gitignore anywhere, so node_modules, dist and .env can get committed
Category: agent operations / security
Where: missing file. There is no .gitignore in project/, in sis-05/ or at the repo root, and .git/info/exclude has only the default comments.
Why: AGENTS.md lines 68 and 72 forbid committing secrets, node_modules/ and dist/. Nothing in git enforces that. It all depends on the agent or you never running "git add ." or "git add -A" after "npm ci" or "npm run build". If that happens once, you commit thousands of files (the SIS README also forbids node_modules). A .env with a key for a future real explain adapter would also go in. Cleaning it up means rewriting history, and AGENTS.md line 70 forbids that.
How to check: run "ls -a" in project/ and at the repo root, and you will see no .gitignore. After "npm ci", run "git status --short" (a safe command per AGENTS.md) and node_modules/ will show as untracked. Needs a run.

2. explain.js has its own copy of the contract, and it already disagrees with the page
Category: correctness (not live yet, because the page does not use explain.js)
Where: src/explain.js line 46 (the TIME regex), lines 61-62, line 23 (SYSTEM_INSTRUCTION rule 3), line 33 (fallback text for invalid_time), line 81 (REASON_WORDS.invalid_time), line 146 (mock text).
Why: there are two separate mismatches.
(a) The page says "Room A-101 is available 22:00-24:00" (availability.test.js line 82). But explain.js only accepts end times up to 23:59, so explainAvailability rejects that valid result with "end must be a time as HH:MM".
(b) In explain.js, invalid_time means "the end is not after the start". In the page contract, invalid_time now means a duration that is not a whole number from 1, an end after 24:00, or a bad HH:MM. So for 11:30 + 0 minutes or 23:30 + 60, the explanation would give a wrong reason.
Cost: whoever connects explain.js to the page later gets wrong or missing explanations. The explain tests use their own toMinutes and call booking.js directly, so they never go through the real page path and will not catch this.
How to check: from project/, after npm ci:
node -e "import('./src/explain.js').then(m=>m.explainAvailability({roomLabel:'Room A-101',start:'22:00',end:'24:00',isAvailable:true,reasonCode:'available'},m.mockAdapter)).then(console.log)"
I expect { ok: false, error: 'end must be a time as "HH:MM".' }, but that is from reading the code. Needs a run.

3. The risk-ID test names will clash with test names that already exist
Category: agent operations / maintainability
Where: AGENTS.md line 64 ("test('R1 ...')"). src/availability.test.js lines 64-92 already use R1-R7. src/booking.test.js line 155 is a second "R5".
Why: your risk register will also use R1, R2 and so on. A new test "R1 ..." for a risk fix will sit next to the old "R1 rule 1 before 2". Then "npx vitest run -t R1" runs both, and a "failed before / passed after" proof becomes ambiguous for you, for an agent and for the grader. The same kind of clash already exists elsewhere: booking.test.js uses test names B1-B6 while B1 and B2 are also booking IDs, and T1-T8 sits next to T01-T14.
How to check: grep for "test('R" in src/ and compare with the IDs in your risk register.

4. Tests and comments point to documents that are not in the project
Category: maintainability
Where: src/availability.test.js line 2 ("Expected values come from README 3.3 and 3.5"), src/booking.test.js lines 1-3 (lab-report.md, suites/first/), src/explain.test.js line 1 (README Part 5), src/explain.js lines 4 and 17, src/availability.js lines 1, 8 and 40, and the codes SC1-SC6 and AC1-AC6 used everywhere.
Why: project/README.md has no numbered sections, and lab-report.md and suites/first/ do not exist here. AGENTS.md line 63 says "never edit an existing expected value". But neither an agent nor a reviewer can open the source those values come from, so they cannot tell whether a failing test is a wrong expectation or a real bug. That makes it easy to "fix" the test instead of the code. explain.js line 154 also mentions a "Simulate API failure" checkbox that index.html does not have.
How to check: open project/README.md and search for "3.3", "3.5" and "SC1". Look for lab-report.md in project/ (there is none).

5. The 120-minute limit and 24:00 are written in many places
Category: maintainability
Where: 120 appears in src/booking.js line 12, src/availability.js line 29, src/validation.js line 54 (message text), src/availability.js line 36, index.html line 54 (max="120") and src/explain.js lines 23, 35, 83 and 146. 1440 is hard-coded in src/booking.js line 10, while src/validation.js line 5 exports END_OF_DAY.
Why: AGENTS.md says the rules live only in booking.js, but the numbers and the texts about them are copied around. If you change the limit to 90, you need about 8 edits. If you miss one, the page shows "at most 120 minutes" while booking.js rejects 100. There is a related silent fallback: messageFor's default branch (availability.js line 36) turns any unknown code into the duration message, and REASON_BY_RULE (booking.js lines 22-28) returns undefined for an unknown rule. A new rule would show a wrong message, and no test would fail.
How to check: grep -n "120" src index.html, and grep -n "1440" src.

6. Node.js 20 is end-of-life, and nothing enforces the Node version
Category: dependency
Where: AGENTS.md line 28 and README.md line 8 ("Node.js 20 or newer"). package.json has no "engines" field and no .nvmrc. package.json lines 13-14 use caret ranges (^6.4.5, ^3.2.7).
Why: Node 20 reached end-of-life at the end of April 2026, so it gets no more security fixes. Please check this date yourself. Your docs still say 20 is fine. Because there is no engines field, npm will not warn anyone who uses an old Node. The caret ranges mean that "npm install" (instead of "npm ci") can pull newer minor versions than the lockfile has, so different people can test against different versions. I also cannot tell from here whether Vite 6.4.5 / Vitest 3.2.7 have open advisories (Vite's dev server has had file-read advisories before). This part is a guess.
How to check: "npm audit" (allowed in AGENTS.md, needs a run), "node --version" (this machine has v22.23.4), and the Node.js release schedule page.

7. If checkAvailability throws, the page keeps showing the old answer
Category: correctness (not live yet)
Where: src/main.js lines 28-38 have no try/catch, and the result is never hidden before a new check. The throws are in src/validation.js line 46 and src/availability.js lines 17 and 21. src/validation.js line 7 only allows times up to 23:59.
Why: an exception stops the handler, but #result still shows the previous "Available". The user does not see any error. Today the checkbox always sends yes/no and the bookings are fixed, so a user cannot cause this. But one small data change can: a booking that ends at "24:00" cannot be written as a booking (parseTime rejects it), so toMinutes throws on every submit.
How to check: node -e "import('./src/availability.js').then(m=>console.log(m.checkAvailability({start:'11:30',durationMinutes:60,now:'09:00',bookings:[{start:'23:00',end:'24:00'}]})))". I expect a TypeError. Needs a run. Then read main.js and see that nothing catches it.

8. "Current time" is typed by hand and defaults to 09:00
Category: correctness / product
Where: index.html line 50 (value="09:00"), src/main.js line 34.
Why: the rules are meant to have no clock, which is fine. But the page does not fill in the real time either. A student who checks at 15:00 and leaves the field alone gets "Room A-101 is available 11:30-12:30" for a time that has already passed. The page answers correctly by its rules, but the answer is wrong for that student. It is your call whether this is in scope, but it should be a conscious decision.
How to check: run "npm run dev", open the page in the afternoon, do not touch "Current time", and press Check.

9. AGENTS.md leaves gaps an agent can walk through
Category: agent operations
Where: AGENTS.md lines 35-47 and 66-73.
Why:
(a) It does not say whether the agent may run "git commit" or "git push". It only forbids force-push and merging its own PR.
(b) The destructive-command list misses commands that also throw away work: "git checkout -- .", "git restore .", "git stash" plus drop, and "git commit --amend" on pushed commits.
(c) "npm run dev" is called "localhost only", but "npm run dev -- --host" is not forbidden, and it would expose the dev server to the network.
(d) "npm run preview" is in package.json but not in either list.
(e) Nothing enforces "npm test must pass": there is no CI and no pre-commit hook. So "paste the real output" depends on trust alone, and an agent could invent the output.
How to check: compare the command lists in AGENTS.md with the "scripts" in package.json and with what an agent did in your own session. Look for a .github/workflows folder (there is none).

10. Duration parsing accepts and rejects some odd inputs
Category: correctness (minor, partly a guess)
Where: src/validation.js lines 8 and 22-27, index.html line 54.
Why: "60.0", "+60" and "0060" are accepted as 60. "1e2" is rejected with "Enter a duration from 1 to 120 minutes" even though it means 100. I think a type="number" input lets the user type "1e2" and returns it as the value, so the page would show an error for a value the browser itself accepts. This is a guess about browser behaviour. Also, the number 100 passed directly is fine, but the string "1e2" is not, so the two paths behave differently. The impact is low, but it is a hidden edge in rule 1.
How to check: type 1e2 in the Duration field in the browser and press Check. Separately, compare checkAvailability with durationMinutes "1e2" and with 100. Needs a run.

Notes
- Security looks good in the current code: grep finds no innerHTML, eval, fetch or import.meta.env in src/ or index.html, and main.js writes only with textContent. The security risks are about process (risk 1, risk 9c) and a future real adapter: an API key put in a VITE_ variable would end up in the built bundle. That last one is a guess about future code, not a current bug.
- Everything I could confirm by reading the code is marked as such. Items 2, 6, 7 and 10 still need the run I named. I did not run tests, npm, or any git command.
- Nothing from your memory store was used for the findings themselves.

Relevant files:
/home/claude/se-practice/sis-05/project/AGENTS.md
/home/claude/se-practice/sis-05/project/src/explain.js
/home/claude/se-practice/sis-05/project/src/availability.test.js
/home/claude/se-practice/sis-05/project/src/main.js
/home/claude/se-practice/sis-05/project/package.json
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | No `.gitignore`, so node_modules, dist, .env can be committed | agent operations | `ls -a` in project/ and repo root; `npm ci` then `git status --short` | confirmed | no `.gitignore` anywhere; `git status` showed `?? node_modules/` |
| 2 | explain.js rejects an end of 24:00 and has the old meaning of invalid_time | correctness | ran `explainAvailability({start:'22:00', end:'24:00', isAvailable:true, reasonCode:'available'}, mockAdapter)` | confirmed | `{"ok":false,"error":"end must be a time as \"HH:MM\"."}`; not live, the page does not import explain.js |
| 3 | Risk-ID test names clash with existing tests R1-R7 | maintainability | `grep -n "test('R" src/*.test.js` | confirmed | R1-R7 in `availability.test.js` lines 64-90 and a second R5 in `booking.test.js` line 155; I put the new risk tests in a new file `src/risks.test.js` |
| 4 | Tests point to documents not in project/ ("README 3.3", lab-report.md) | maintainability | `head -2 src/availability.test.js`; opened `project/README.md` | confirmed | the test says "Expected values come from README 3.3 and 3.5"; project/README.md has no numbered sections and there is no lab-report.md in project/ |
| 5 | The 120-minute limit is copied in many places | maintainability | `grep -n "120" src/*.js index.html` without tests | confirmed | 10 lines, e.g. `booking.js:12`, `availability.js:29`, `validation.js:54`, `index.html:54` |
| 6 | Node 20 is end-of-life and nothing enforces the Node version | dependency | `grep -c engines package.json`; `node --version` | plausible | no `engines` field (0) and docs say "Node.js 20 or newer"; I did not check the EOL date myself |
| 7 | A booking that ends at 24:00 makes checkAvailability throw, and main.js does not catch it | correctness | ran `checkAvailability` with bookings `[{start:'23:00', end:'24:00'}]`; read `main.js` lines 28-38 | confirmed | `THROWS TypeError: Every booking needs a start and an end as "HH:MM".`; no try/catch in main.js. The user cannot cause it with the fixed data |
| 8 | "Current time" is fixed to 09:00, so past times show Available | correctness | Playwright on the dev page at the real time | confirmed | real clock 17:42, `#now` 09:00, page said "Available - Room A-101 is available 11:30-12:30." |
| 9 | AGENTS.md does not forbid `npm run dev -- --host` or say who may push | agent operations | read `AGENTS.md` Safe commands and Forbidden actions; grep in AGENTS.md for `--host` and `git push` | confirmed | 1 match, only `git push --force`; `--host`, plain `git push` and `git commit` are not mentioned |
| 10 | "1e2" is accepted by the browser but rejected by the page | correctness | typed `1e2` in the Duration field (Playwright); `checkAvailability` with "1e2" and 100 | confirmed | field value "1e2", page: `invalid_time` "Enter a duration from 1 to 120 minutes."; the number 100 gives available 11:30-13:10 |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | "Current time" is a fixed 09:00 → a student checks in the afternoon without changing it → the page says a past time is Available and the student goes to a room for a slot that has passed | `index.html` (line 50), `src/main.js` | finding 8: at 17:42 the page said "Available ... 11:30-12:30" | confirmed | 3 | 2 | 6 | fill "Current time" with the real clock on load in `main.js`; the field stays editable and the rules stay pure | Serdar | test `R1` in `src/risks.test.js` fails first; on the page `#now` equals the clock |
| R2 | agent operations | no `.gitignore` → I or an agent runs `git add -A` after `npm ci` or `npm run build` → node_modules (thousands of files), dist or a future .env are committed and need a history rewrite, which AGENTS.md forbids | missing: .gitignore | finding 1: `git status --short` showed `?? node_modules/` after `npm ci` | confirmed | 2 | 3 | 6 | add `project/.gitignore` with node_modules/, dist/, .env, .env.* | Serdar | test `R2` fails first; `git status --short` no longer lists node_modules |
| R3 | maintainability | the 120 limit and its message are copied in 10 lines → someone changes the limit in one place → the page says "at most 120" while the rule rejects something else | `src/booking.js`, `src/availability.js`, `src/validation.js`, `index.html` | finding 5: grep shows 10 lines | confirmed | 2 | 2 | 4 | one exported `MAX_DURATION` constant used by the rule and the messages | Serdar | grep for 120 shows only the constant; `npm test` passes |
| R4 | dependency | vitest 3.2.7 has known advisories → an attacker-controlled mock or worker option during tests → code runs on my machine | `package-lock.json` | `npm audit`: 3 vulnerabilities (1 moderate, 2 critical) | confirmed | 1 | 3 | 3 | reviewed upgrade to vitest 5 in its own PR (breaking) | Serdar | `npm audit` shows 0; `npm test` still passes |
| R5 | correctness | a booking that ends at 24:00 cannot be written as data → `toMinutes` throws and `main.js` has no try/catch → the page keeps the old answer with no error | `src/availability.js` (line 21), `src/main.js` | finding 7: `TypeError: Every booking needs a start and an end` | confirmed | 1 | 2 | 2 | accept "24:00" as an end, and catch errors in main.js to show a message | Serdar | a test with a 23:00-24:00 booking |
| R6 | maintainability | `src/explain.js` keeps an old copy of the contract → someone connects it to the page again → wrong or missing explanations (24:00 rejected) | `src/explain.js` | finding 2: explainAvailability rejects end 24:00 | confirmed | 1 | 2 | 2 | remove it or update it to the start + duration contract before it is used | Serdar | its tests pass with 24:00; or the file is gone and `npm test` passes |
| R7 | dependency | no `engines` field and the docs say Node 20 → someone runs it on an end-of-life Node → no security fixes, no warning | missing: engines field in package.json | finding 6: `grep -c engines package.json` gives 0 | plausible | 2 | 1 | 2 | add `"engines": { "node": ">=22" }` and update the docs | Serdar | `npm ci` on Node 20 shows an engine warning |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** - score 6 (3 × 2): likely, because every visit after 09:00 that leaves the field alone gets it, and I saw it at 17:42; moderate, because the student goes to the room for nothing, but nothing is booked or lost.
2. **R2** - score 6 (2 × 3): possible, because it needs one `git add -A` after `npm ci`, and `git status` already lists node_modules; serious, because a committed .env key or thousands of files need a history rewrite.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command| yes | `npm test` runs all 52 Vitest tests with one command (§2.3) |
| 1b | Lint or type check| no | no lint or type check: `npm run lint` → `Missing script: "lint"`, no ESLint, no TypeScript |
| 1c | Build or run from a clean copy| yes | `npm ci && npm run build` on a clean copy: `✓ built in 141ms` (§2.2) |
| 1d | Pinned dependencies| yes | `package-lock.json` pins every version; `npm ci` installs exactly it |
| 2a | README accurate| yes | `project/README.md` commands `npm ci`, `npm run dev`, `npm test`, `npm run build` all ran as written (§2.2) |
| 2b | Reproducible setup| yes | README gives Node 20+, `npm ci`, `npm run dev` and the URL; it worked on a clean copy |
| 2c | `AGENTS.md` with safe commands and forbidden actions| yes | `project/AGENTS.md`: `## Safe commands` and `## Forbidden actions` (§3.2) |
| 3a | CI| no | no CI: no `.github/workflows` folder, nothing runs on a push |
| 3b | Logging an agent can read| yes | Vitest prints each failing test with expected and received; Vite prints build errors; both readable by an agent in the terminal |
| 3c | Security safeguards| no | no secret scanning and no automatic dependency audit; input validation exists in `src/validation.js`, `npm audit` only by hand |
| 3d | Review gate before merge| yes | `AGENTS.md` `## Forbidden actions`: "Do not merge or approve your own pull request: a human reviews every change before merge" |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- Level 1 has 3 of 4 rows (75%, less than 80%), so the project is Level 0, even though 2a-2c are yes.
- 1b: a lint or type check that runs with one command, e.g. ESLint added after a reviewed dependency change, as `npm run lint`.
- For Level 2 after that: nothing more, 2a-2c are already yes.
- For Level 3: 3a a CI workflow that runs `npm ci`, `npm test` and `npm run build` on every push; 3c secret scanning and `npm audit` in CI.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I took the assistant's idea for `src/main.js`: on load the page writes the real local time into "Current time" with the existing `formatTime`, so the rules stay pure and get `now` as an input, and the user can still change the field. **Rejected:** its `index.html` change (removing `value="09:00"`), because `main.js` overwrites the value on load anyway and a smaller diff is easier to review. **Fixed its test:** it read `els.now.value`, but `main.js` never asks for the field at load, so the test failed with `TypeError: Cannot read properties of undefined` - the wrong reason. I changed it to read `document.getElementById('now').value`, so it fails exactly on "09:00 instead of 16:51". I also updated the `src/main.js` row in AGENTS.md so the architecture stays true. On the real page at 17:43 the field showed 17:43 and 11:30 became `past_time` ("Choose a start time later than now (17:43).").

The test that fails before the fix (or why a test is not feasible):

```text
$ NO_COLOR=1 npx vitest run src/risks.test.js   (before the fix)

 RUN  v3.2.7 /home/claude/se-practice/sis-05/project

 ❯ src/risks.test.js (1 test | 1 failed) 50ms
   × R1 the page fills "Current time" from the real clock (16:51), not a fixed 09:00 49ms
     → expected '09:00' to be '16:51' // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/risks.test.js > R1 the page fills "Current time" from the real clock (16:51), not a fixed 09:00
AssertionError: expected '09:00' to be '16:51' // Object.is equality

Expected: "16:51"
Received: "09:00"

 ❯ src/risks.test.js:22:48
     20|   vi.resetModules();
     21|   await import('./main.js');
     22|   expect(document.getElementById('now').value).toBe('16:51'); // the f…
       |                                                ^
     23| });
     24| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  17:43:29
   Duration  269ms (transform 68ms, setup 0ms, collect 16ms, tests 50ms, environment 0ms, prepare 59ms)
```

The diff (`git diff`):

```text
$ git diff 296a15c d663592   (commit d663592: the R1 fix, its test and the AGENTS.md line)
diff --git a/sis-05/project/AGENTS.md b/sis-05/project/AGENTS.md
index d931e91..9889ea1 100644
--- a/sis-05/project/AGENTS.md
+++ b/sis-05/project/AGENTS.md
@@ -14,7 +14,7 @@ real room names, timetables, people or KBTU portal data.
 | File | What it does |
 | --- | --- |
 | `index.html` | the page: the form (current time, start, duration, blocked) and the result box |
-| `src/main.js` | UI only: reads the form, calls `checkAvailability`, shows the result with `textContent` |
+| `src/main.js` | UI only: fills "Current time" from the clock on load, reads the form, calls `checkAvailability`, shows the result with `textContent` |
 | `src/availability.js` | `checkAvailability()`: the fixed data (A-101, bookings B1 10:00-11:00, B2 14:00-15:00) and the output `{ isAvailable, reasonCode, message }` |
 | `src/validation.js` | `validateRequest()`: "HH:MM" and duration to minutes, rule 1 `invalid_time` |
 | `src/booking.js` | `checkBooking()` / `availabilityReason()` / `canBook()`: rules 2-6 in order, the only place they are written |
diff --git a/sis-05/project/src/main.js b/sis-05/project/src/main.js
index d59ac86..b7252b4 100644
--- a/sis-05/project/src/main.js
+++ b/sis-05/project/src/main.js
@@ -1,6 +1,7 @@
 // Week 12 - the UI display only. No booking rules here: the decision comes from availability.js,
 // which uses validation.js (rule 1) and booking.js (rules 2-6). Everything is shown with textContent.
 import { checkAvailability, ROOM_NAME, FIXED_BOOKINGS } from './availability.js';
+import { formatTime } from './validation.js';
 
 const $ = id => document.getElementById(id);
 
@@ -38,4 +39,9 @@ $('form').addEventListener('submit', event => {
 });
 
 $('blocked').addEventListener('change', showRoom);
+
+// R1: start "Current time" from the real clock (local time). Only the page reads the clock;
+// the rules still get "now" as an input, and the user can still change the field.
+function clockTime(date) { return formatTime(date.getHours() * 60 + date.getMinutes()); }
+$('now').value = clockTime(new Date());
 showRoom();
diff --git a/sis-05/project/src/risks.test.js b/sis-05/project/src/risks.test.js
new file mode 100644
index 0000000..d11ae36
--- /dev/null
+++ b/sis-05/project/src/risks.test.js
@@ -0,0 +1,23 @@
+// Tests for the risks in sis-05/report.md section 6. Names start with the risk ID.
+// They live in their own file because availability.test.js already has tests named R1-R7.
+import { test, expect, vi, afterEach } from 'vitest';
+
+afterEach(() => { vi.useRealTimers(); delete globalThis.document; });
+
+// A tiny stand-in for the page: only what main.js touches. "now" starts as the HTML value 09:00.
+function fakePage() {
+  const els = {};
+  const el = value => ({ value, textContent: '', className: '', hidden: false, checked: false,
+    addEventListener() {}, replaceChildren() {} });
+  globalThis.document = { getElementById: id => (els[id] ??= el(id === 'now' ? '09:00' : '')), createElement: () => el('') };
+  return els;
+}
+
+test('R1 the page fills "Current time" from the real clock (16:51), not a fixed 09:00', async () => {
+  vi.useFakeTimers({ toFake: ['Date'] });          // only Date, so module loading is not affected
+  vi.setSystemTime(new Date(2026, 11, 2, 16, 51)); // local time, so the time zone does not matter
+  fakePage();
+  vi.resetModules();
+  await import('./main.js');
+  expect(document.getElementById('now').value).toBe('16:51'); // the field as the page leaves it after loading
+});
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I took the assistant's `.gitignore` (node_modules/, dist/, .env, .env.*) and its test with `git check-ignore`, which also checks that `src/main.js`, `index.html` and `package-lock.json` are NOT ignored, so a too-wide pattern would fail. **Rejected:** nothing in the content, but I did not take its hint to apply the diff with `git apply`; I made the 4-line file by hand. I also updated the AGENTS.md line about node_modules so an agent knows they are ignored and must not be forced in. I checked that `git config core.excludesfile` is empty, so the test could not pass before the fix because of a global ignore. After the fix `git status --short sis-05` no longer lists `node_modules/`.

The test that fails before the fix (or why a test is not feasible):

```text
$ NO_COLOR=1 npx vitest run src/risks.test.js -t R2   (before the fix)

 RUN  v3.2.7 /home/claude/se-practice/sis-05/project

 ❯ src/risks.test.js (2 tests | 1 failed | 1 skipped) 15ms
   ↓ R1 the page fills "Current time" from the real clock (16:51), not a fixed 09:00
   × R2 git ignores node_modules/, dist/ and .env files, but not the source 14ms
     → node_modules/vite/package.json: expected false to be true // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/risks.test.js > R2 git ignores node_modules/, dist/ and .env files, but not the source
AssertionError: node_modules/vite/package.json: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/risks.test.js:32:118
     30| 
     31| test('R2 git ignores node_modules/, dist/ and .env files, but not the …
     32|   for (const p of ['node_modules/vite/package.json', 'dist/index.html'…
       |                                                                                                                      ^
     33|   for (const p of ['src/main.js', 'index.html', 'package-lock.json']) …
     34| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 1 skipped (2)
   Start at  17:44:00
   Duration  240ms (transform 52ms, setup 0ms, collect 16ms, tests 15ms, environment 0ms, prepare 70ms)
```

The diff (`git diff`):

```text
$ git diff d663592 f4fc23b   (commit f4fc23b: the R2 fix, its test and the AGENTS.md line)
diff --git a/sis-05/project/.gitignore b/sis-05/project/.gitignore
new file mode 100644
index 0000000..d505461
--- /dev/null
+++ b/sis-05/project/.gitignore
@@ -0,0 +1,4 @@
+node_modules/
+dist/
+.env
+.env.*
diff --git a/sis-05/project/AGENTS.md b/sis-05/project/AGENTS.md
index 9889ea1..0254e6e 100644
--- a/sis-05/project/AGENTS.md
+++ b/sis-05/project/AGENTS.md
@@ -69,5 +69,5 @@ There is no lint script yet. Do not add one without asking (it is a dependency c
 - **Never deploy to production**: no Netlify, Vercel, GitHub Pages, `--prod` or publish. A human decides releases.
 - **Never run destructive commands**: no `rm -rf`, `git reset --hard`, `git push --force`, `git clean`, deleting branches or history.
 - **Never change dependencies without review**: no `npm install <pkg>`, `npm update`, `npm audit fix` or edits to `package.json` / `package-lock.json` unless a human approved it first.
-- Do not commit `node_modules/` or `dist/`.
+- Do not commit `node_modules/`, `dist/` or `.env`: they are in `.gitignore`, never force them in with `git add -f`.
 - Do not merge or approve your own pull request: a human reviews every change before merge.
diff --git a/sis-05/project/src/risks.test.js b/sis-05/project/src/risks.test.js
index d11ae36..15e8616 100644
--- a/sis-05/project/src/risks.test.js
+++ b/sis-05/project/src/risks.test.js
@@ -1,6 +1,8 @@
 // Tests for the risks in sis-05/report.md section 6. Names start with the risk ID.
 // They live in their own file because availability.test.js already has tests named R1-R7.
 import { test, expect, vi, afterEach } from 'vitest';
+import { spawnSync } from 'node:child_process';
+import { fileURLToPath } from 'node:url';
 
 afterEach(() => { vi.useRealTimers(); delete globalThis.document; });
 
@@ -21,3 +23,12 @@ test('R1 the page fills "Current time" from the real clock (16:51), not a fixed
   await import('./main.js');
   expect(document.getElementById('now').value).toBe('16:51'); // the field as the page leaves it after loading
 });
+
+const PROJECT = fileURLToPath(new URL('..', import.meta.url));
+// true when git would ignore the path (check-ignore exits 0), false when "git add -A" would take it.
+const ignored = path => spawnSync('git', ['check-ignore', '-q', path], { cwd: PROJECT }).status === 0;
+
+test('R2 git ignores node_modules/, dist/ and .env files, but not the source', () => {
+  for (const p of ['node_modules/vite/package.json', 'dist/index.html', '.env', '.env.local']) expect(ignored(p), p).toBe(true);
+  for (const p of ['src/main.js', 'index.html', 'package-lock.json']) expect(ignored(p), p).toBe(false);
+});
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
$ NO_COLOR=1 npm test

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /home/claude/se-practice/sis-05/project

 ✓ src/explain.test.js (11 tests) 112ms
 ✓ src/risks.test.js (2 tests) 58ms
 ✓ src/booking.test.js (26 tests) 8ms
 ✓ src/availability.test.js (15 tests) 7ms

 Test Files  4 passed (4)
      Tests  54 passed (54)
   Start at  17:44:06
   Duration  1.12s (transform 115ms, setup 0ms, collect 145ms, tests 184ms, environment 1ms, prepare 235ms)

$ npm run build
transforming...
✓ 7 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                3.61 kB │ gzip: 1.47 kB
dist/assets/index-CXm0CUwQ.js  4.27 kB │ gzip: 1.85 kB
✓ built in 144ms
$ npm audit | tail -4
3 vulnerabilities (1 moderate, 2 critical)

To address all issues (including breaking changes), run:
  npm audit fix --force
$ grep -c innerHTML src/main.js index.html
src/main.js:0
index.html:0
$ git status --short ..   (with node_modules/ and dist/ on disk)
(empty)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

- Lint and type check: not run, they do not exist (row 1b).
- CI: there is none, so nothing ran on a push (row 3a).
- No browser test in the repo: I checked the page with a Playwright script in my session (R1 at 17:43), it is not a committed test.
- Phone width: not checked again after the R1 change; only `main.js` changed, not the layout.
- Node 20: not run, only Node v22 (R7 stays plausible).
- The R2 test was not run outside a git checkout: there `git check-ignore` exits 128 and the test would fail.
- No re-check of explain.js beyond the one run in finding 2 (R6 unchanged).

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | test `R1` failed before (`expected '09:00' to be '16:51'`) and passes after; on the page at 17:43 the field showed 17:43. L goes to 1: only a page left open for hours, or a student who types an old time, gets a past slot now. I stays 2 |
| R2 | 2 | 3 | 6 | 1 | 3 | 3 | test `R2` failed before (`node_modules/vite/package.json: expected false to be true`) and passes after; `git status --short` with node_modules/ and dist/ on disk is empty. L goes to 1: `git add -A` no longer takes them; `git add -f` still can. I stays 3 |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

R1: the field is filled once when the page loads; it does not tick, so a tab left open from 09:00 to 15:00 still sends 09:00, and the user can type any time. I kept it editable on purpose, because the contract makes "now" an input and the tests need 09:00. R2: `.gitignore` covers only `project/`, not the whole repository, and `git add -f` or a file named differently (for example `secrets.json`) still gets in; there is no secret scanning (row 3c). The R2 test depends on git being installed. R3-R7 are not fixed: R4 (vitest advisories, 3) needs a breaking upgrade in its own reviewed PR.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | fix R3: replace the 10 copies of 120 with one exported `MAX_DURATION` in `src/booking.js`, used by `availability.js`, `validation.js` and the messages; no behaviour change |
| Isolation (branch or worktree) | its own git worktree on a new branch `agent/r3-max-duration` from `sis-05`, never on `sis-05` or `main` directly |
| Allowed files | only `project/src/booking.js`, `project/src/availability.js`, `project/src/validation.js`, `project/index.html` and a new test in `project/src/risks.test.js`; not `package.json`, `package-lock.json`, `AGENTS.md` or other tests |
| Commands | only the AGENTS.md safe commands: `npm ci`, `npm test`, `npx vitest run src/risks.test.js`, `npm run build`, `git status`, `git diff`; no network except `npm ci` |
| Time limit | 30 minutes and at most 3 test runs that fail; after that it stops and reports instead of trying more changes |
| Prohibited operations | the four AGENTS.md forbidden actions (secrets, deploys, destructive commands like `rm -rf` or `git push --force`, dependency changes) plus: no editing expected values in existing tests, no `--host`, no merge |
| Required artifacts | a change summary, the full `git diff`, the real `npm test` output before and after, the `npm run build` result, `grep -n 120 src` after, and risk notes (what it did not check) |
| Human approval, failure and rollback | I review the diff and the logs and approve the PR myself; if a test fails or a file outside the list changed, I reject it and delete the branch and worktree; after a merge, `git revert` of that one commit |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

After fixing R1 and R2, their risk scores decreased to 2 and 3, and the highest remaining risk is R3 with a score of 4. All 54 tests passed, the build was successful, and no risks reached the critical threshold of 6. However, the project is still at readiness Level 0, has no linting or CI, and contains three vulnerabilities in Vitest (R4). Therefore, I recommend a conditional release, with the requirement to update Vitest, introduce linting, and configure CI.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

During this practice, I used Claude Code with the model claude-opus-5-5 to review the project, identify potential risks, and suggest improvements. The AI received access to the project files, source code, tests, configuration files, and AGENTS.md. This helped it understand the project structure and work with the existing development commands.

One useful finding was that the current time was hardcoded to 09:00. Because of this, the application showed the 11:30 slot as available even when the actual time was 16:51. However, the first test generated by AI failed because of a TypeError instead of the actual time-related issue, so I had to correct the test.

I personally checked the test results, build status, and Git changes instead of relying only on the AI responses. The R1 test failed before the fix and passed after it, confirming that the issue was resolved. I also checked that node_modules was no longer shown in git status after fixing R2. These results helped me reduce the risk scores and make the release decision.

AGENTS.md was useful because the AI already knew which commands to execute and how to work with the project. However, it did not include restrictions on using --host or executing git push without permission. In the future, I would add clearer security rules, introduce linting and CI, update vulnerable dependencies, and continue manually checking AI-generated changes.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code, a read-only Plan subagent (no Edit or Write tools), 2026-12-02 16:49 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | read project/AGENTS.md and all files; READ-ONLY, do not modify or create files, do not run tests or invent results; propose 8-10 risks in the five categories with file, line, why and how I can check (full prompt in §5.1) |
| Output I used | its 10 findings as candidates for §5.2; findings 1, 5 and 8 became R2, R3 and R1 in the register |
| Problems I found in it | none of it was run by the assistant, so every item was only a candidate. It guessed the browser lets "1e2" through (true when I typed it) and that Node 20 is end-of-life (I did not check the date, so plausible). It reported test-name clashes that are real but not a risk to users |
| Changes I made | I did not take its categories as they were: it called finding 1 "agent operations / security", I chose agent operations; I added my own verification column and labels |
| How I verified it | each finding by a command or a run: `git status` after `npm ci`, node one-liners for explain.js and a 24:00 booking, grep for 120 and R-test names, Playwright on the page (09:00 default at 17:42); `git status --short sis-05` was empty after the review |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code, a read-only Plan subagent, 2026-12-02 17:28 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | propose minimal patches as text (no file changes) for R1 (Current time fixed to 09:00) and R2 (no .gitignore), each with a Vitest test named with the risk ID that fails before the fix, in a new file because R1-R7 test names already exist |
| Output I used | the `clockTime` + `formatTime` change in `src/main.js`, the fake-document R1 test, the 4-line `.gitignore` and the `git check-ignore` R2 test |
| Problems I found in it | its R1 test read `els.now`, which `main.js` never creates at load, so it failed with a TypeError instead of the real reason; its `index.html` change was not needed; it said it had not run anything, which was true |
| Changes I made | I rewrote the R1 assertion to read `document.getElementById('now').value`, rejected the `index.html` hunk, wrote the files by hand instead of `git apply`, and added one AGENTS.md line per fix |
| How I verified it | ran each test before the fix (R1: `expected '09:00' to be '16:51'`, R2: `expected false to be true`) and after (pass); full `npm test` 54 passed; page check at 17:43; `git status` empty with node_modules/ and dist/ on disk |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude Code, my main Claude session, 2026-12-02 16:47 (files rebuilt the same on 2026-12-06) |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | rewrite project/AGENTS.md for the code as it is now (the old one described the Week 10 contract) with the seven topics, only commands that exist, and the four forbidden actions; also write a short project README |
| Output I used | the new `project/AGENTS.md` and `project/README.md` (commit bd70eb8) |
| Problems I found in it | the old file said "Edit any file in the project" and listed only booking.js; the first draft did not say who may push or forbid `npm run dev -- --host` (finding 9 of the review found that later) |
| Changes I made | I kept the four forbidden actions word for word from the task, added "no lint script yet" so an agent does not invent `npm run lint`, and later added the R1 and R2 lines |
| How I verified it | every safe command was run: `npm ci`, `npm test`, `npx vitest run src/availability.test.js`, `npm run build`, `npm run dev`, `npm audit`; the checker P3-P5 pass |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run was clean, 23/23 PASS |
