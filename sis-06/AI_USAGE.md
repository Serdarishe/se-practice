# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code, a general-purpose subagent | claude-opus-5-5 | code-based implementation (Task 2) | `code/README.md`, `code/index.html`, `code/package.json`, `code/src/validation.js`, `code/src/reservations.js`, `code/src/ui.js`, `code/test/reservations.test.js` |
| Claude Code, a read-only Plan subagent | claude-opus-5-5 | read-only code review (Task 5) | none — "do not modify files" |
| Claude Code, my main Claude session | claude-opus-5-5 | wrote the Google Sheets formulas as an .xlsx and checked them in LibreOffice; ran the tests, the page checks, the finding checks and the two fixes; drafted report.md §1-§9.1 and §11; translated my §8.3, §9.2 and §10 from Russian | `report.md`, `code/index.html` and `code/test/reservations.test.js` (fixes 1 and 3), `evidence/code-*.png`, `lowcode/Campus_Event_Seats.xlsx` (my export), `submission.yml`, this file |

**The low-code platform's built-in AI:** not used
<!-- Gemini in Google Sheets was not used. The formulas came from Claude (row 3); I imported the file, typed every T1-T10 input in Google Sheets myself and took the lowcode-*.png screenshots. -->

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** no
<!-- Claude ran every check (the swapped copy, file://, two tabs, the renamed id, npm test, the server line) in my session and showed me the output; I read the results and agreed with the labels. -->

**The eight test cases in report.md §5 were written before I built either version:** yes
<!-- Commit 38af46a "sis-06: test cases before implementation", before the code (c21206d) and the sheet. -->

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no
<!-- The selection (§8.3), the release decision (§9.2) and the reflection (§10) are mine: I wrote them in Russian and Claude translated them word for word. The acceptance criteria, the test cases, the finding labels and the threat model were proposed by Claude; I read them and agreed. The verdicts are the observed results compared with the expected ones. -->

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes
<!-- All student IDs (S101-S209) and the event are fictional. -->

**Anything I accepted from the AI without fully understanding it:**
The long nested IF with COUNTIFS and SUMIFS in sheet Requests column C (`lowcode/Campus_Event_Seats.xlsx`): I tested it with T1-T10 and the bad inputs, but I did not read every part of it.

Signed: Serdar Dundar
Date: 2026-12-06
