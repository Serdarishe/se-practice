# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai agent session) | claude-opus-5-5 | the change and the regression test (Parts 3–4), if an assistant wrote any of it: Claude wrote the message change, T5 update, C3/C2 tests and the review fix 4ad4d09; also app/README.md, app/.gitignore, ran npm test, C1-C7 before/after and took before.png / after.png; made the commits in my name and gave them to me as a git bundle, I pushed | week-13/app/src/availability.js, week-13/app/src/availability.test.js, week-13/app/README.md, week-13/app/.gitignore, week-13/evidence/fix.diff, before.png, after.png, lab-report.md, AI_USAGE.md, submission.yml |
| ChatGPT | free plan, model not displayed | the simulated AI-agent review (Part 7) | none — a chat, read-only |
| ChatGPT | free plan, model not displayed | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

**Every line of the change and the test was read by me before I committed it:** no
<!-- Name anything you committed without reading. -->
Claude made the commits a29806e, b522667 and 4ad4d09 in my name. I read the diff on PR #22 (Files changed) before the merge, not before each commit.

**My pull request was approved by a classmate, never by me or by a second account of mine:** yes

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no
<!-- If "yes": which one, the exact model, and for which part. -->
Claude read the diff of PR #17, listed what can be checked, and drafted the two comments and the approval sentence as examples. I chose them and posted them myself. My replies to Ismatulla607's comments on PR #22 were also drafted by Claude and posted by me.

**I classified every AI finding in §8.2 after checking it myself:** no
Claude ran the checks (inputs NaN, Infinity, -5, 'abc', '', 30.5, 122, 180 through checkAvailability, and a search of the test files) and proposed the labels. I read the results and agreed with each label.

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** yes
Claude (claude-opus-5-5) wrote the text of issues #20 and #21, the PR #22 description, the lab-report sections 1-9 and the agent task spec (9.2), and guided me step by step on GitHub. Section 10 is my own answers in Russian; Claude translated them to simple English and shortened them to fit 150 words, without adding ideas.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
The test outputs and C1-C7 come from real runs in Claude's workspace (paths shortened to .../se-practice). git check-ignore and git log were also real runs there.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The vitest test syntax in app/src/availability.test.js (describe / expect / toContain) I understand in general, not every detail.

Signed: Serdar Dundar
Date: 2026-12-12
