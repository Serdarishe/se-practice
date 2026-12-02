# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code subagent (normal agent type, can edit) | claude-opus-5-5 | the feature: mock adapter, explain.ts, the button (Task 3) | `app/src/booking.js`, `app/src/explain.js`, `app/src/explain-panel.html`, `app/index.html`, `app/src/main.js` (each decided in lab-report.md 4.2) |
| three fresh Claude Code subagents, no tools | claude-sonnet-5-5 | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Claude Code subagent, read-only "Plan" agent type (no Edit/Write tools) | claude-sonnet-5-5 | read-only agentic review (Task 6) | none — "Do not edit files"; `git status` was empty afterwards |
| Claude (Claude app agent session, Claude Code harness) | claude-opus-5-5 | the two fixes (Task 7), the E1-E9 and V1/V2 tests, the two changes to explain.js in 4.2, the page check and screenshots, all runs and commits, drafting lab-report.md sections 1-9 and submission.yml, translating my Russian text | `app/src/explain.js`, `app/src/explain.test.js`, `evidence/`, `lab-report.md`, `AI_USAGE.md`, `submission.yml` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes - each diff was read before the commit; the two changes to `explain.js` (prompt B, no 24:00) were decided in 4.2 and typed in by the Claude session
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes - each was re-run in node, in the tests or read in the code in my Claude session (how is in 7.3)

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
The Claude session (claude-opus-5-5) drafted lab-report.md sections 1-9, including the contract, the decisions, the prompt scores and the finding labels. **Section 10 is my own**: I wrote it in Russian and Claude only translated it.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The regular expressions in `app/src/explain.js` (`NEGATIVE`, `POSITIVE`, `CLOCK`, `OTHER_TIME`, `REASON_WORDS`): I know what each one is for and the tests cover them, but I did not check every word they could match.

Signed: Serdar Dundar
Date: 2026-12-02
