# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code, read-only Plan subagent | claude-opus-5-5 | read-only risk review (Task 4) | none — "do not modify files" |
| Claude Code, read-only Plan subagent | claude-opus-5-5 | proposed patches and tests for R1 and R2 as text (Task 7) | none itself; I applied a reviewed version to `project/src/main.js`, `project/src/risks.test.js`, `project/.gitignore` |
| Claude Code, my main Claude session | claude-opus-5-5 | wrote `project/AGENTS.md` and `project/README.md`, ran all commands, tests and page checks, drafted report.md §1-§9.1 and §11, translated my §9.2 and §10 from Russian | `project/AGENTS.md`, `project/README.md`, `project/src/main.js`, `project/src/risks.test.js`, `project/.gitignore`, `report.md`, `submission.yml`, this file |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no
<!-- Claude ran every check command in my session and showed me the output; I read the results and agreed with the labels. -->

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- The diffs are in report.md §8.1 and §8.2. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** I pasted it
<!-- Every prompt said "Read project/AGENTS.md first"; Claude Code loads CLAUDE.md by itself, not AGENTS.md. -->

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no
<!-- The release decision (§9.2) and the reflection (§10) are mine: I wrote them in Russian and Claude translated them word for word. The weaknesses, the finding labels, the L × I scores, the top two and the pattern decision were proposed by Claude with the evidence; I read them and agreed. -->

**Every output in report.md was pasted from a real run, unedited:** yes
<!-- My cloud work folder was reset before I pushed, so on 2026-12-06 the branch was rebuilt with the same steps and every command was run again; the outputs are from those runs. The review answer (§5.1) is from the run on 2026-12-02. -->

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
The fake `document` object in the R1 test (`src/risks.test.js`): I know it stands in for the page so main.js can load without a browser, but I did not read every line of it.

Signed: Serdar Dundar
Date: 2026-12-06
