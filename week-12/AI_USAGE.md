# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (a subagent started from my Claude session) | claude-opus-5-5 | the code-based build, with the deck's implementation prompt (Task 3) | app/index.html, app/src/main.js, app/src/validation.js, app/src/availability.js, app/src/availability.test.js |
| Google Sheets built-in AI (Gemini) | not used (free personal Google account) | the low-code build: the builder's own AI, if you used it (Task 4) - not used. The formulas were written by Claude (my main Claude session, claude-opus-5-5) as an .xlsx; I imported it into Google Sheets and ran T1-T8 there myself | lowcode/Smart_Campus_A-101.xlsx (the formulas in Check!B7:B9) |
| Claude Code (a fresh subagent with no earlier context) | claude-opus-5-5 | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Reviewed together with my main Claude session (it ran the tests and the page checks, I made the decisions in §4.4). Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes
<!-- The checks (third booking in a copy of the export, npm audit --omit=dev, re-opening the export in LibreOffice) were run in my Claude session; I read the results and chose the labels. -->

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Claude (my main Claude session, claude-opus-5-5): it drafted most of the text in lab-report.md (§1-§9.3), wrote the Google Sheets formulas, ran the Vitest and Playwright checks of the code build, ran `npm audit`, and translated my own answers for §9.4 and §10 from Russian to English. The decisions, the recommendation and the reflection are mine.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
The long nested IF with SUMPRODUCT in Check!B7: I tested it with T1-T8 and the three bad inputs, but I did not read every part of it.

Signed: Serdar Dundar
Date: 2026-12-02
