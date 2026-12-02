# Week 01 — Manual vs AI: Comparison

**Name:** Serdar Dundar (24B031016)
**Group:** CSCI-2208
**Date:** 2026-12-02 (late)

---

## 1. Facts

| | Manual (Part 1) | Rocket (Part 2) |
| --- | --- | --- |
| Language / stack used | Python 3, standard library, console script | Python 3, standard library, console script with options (the AI chose it; Claude instead of Rocket, see AI_USAGE.md) |
| Time to first version that ran | about 2 min - written by Claude, not by me (see AI_USAGE.md) | about 30 s after the one-line prompt |
| Time to all 4 test cases passing | about 2 min - all four passed on the first run | about 2 min: 1 prompt + 1 fix prompt |
| Number of attempts / prompts needed | 1 | 2 prompts (the one-line prompt, then one fix); plus one discarded run that had read the spec |
| Lines of code you actually wrote | 0 - the 42 code lines of `marks.py` (non-empty, non-comment) were written by Claude | 0 - the AI wrote 89 code lines (first version) / 117 (after the fix), non-empty and non-comment, plus a test file |
| Did it handle invalid marks (case B)? | yes - ignores -5, 101, abc and the empty value | first version: no - stopped with "Error: mark -5 is out of range"; after the fix: yes |
| Did it handle an empty list (case D)? | yes - "No valid marks (0-100) were given, so there are no statistics." | first version: no crash, but "Error: 'abc' is not a number"; after the fix: "No valid marks to calculate statistics" |
| Did it use the ≥ 50 pass threshold? | yes | yes - it guessed 50 by itself (and added `--pass-mark` to change it) |
| Output format matches the spec? | yes - valid count, average 2 decimals, highest/lowest as given, pass rate 1 decimal | mostly: first version printed "Students" instead of the number of valid marks; after the fix yes, with extra lines (ignored values, "3/5 scored >= 50") |
| Can you explain every line of it? | yes - it is short: parse, filter 0-100, then five lines of output | not every line: argument parsing and the input modes are more than the task needs |

## 2. Test results

| Case | Input | Manual output | Rocket output | Spec says | Match? |
| --- | --- | --- | --- | --- | --- |
| A | `85, 23, 45, 90, 92` | 5 valid, 67.00, 92, 23, 60.0% | first version: Students 5, 67.00, 92, 23, 60.0% | avg 67.00 · high 92 · low 23 · pass 60.0% | manual yes; AI yes |
| B | `88, 47, -5, 101, abc, 73, 50, , 100` | 5 valid, 71.60, 100, 47, 80.0% | first version: `Error: mark -5 is out of range (0-100)`; after the fix: 5 valid, 71.60, 100, 47, 80.0% | avg 71.60 · high 100 · low 47 · pass 80.0% | manual yes; AI no (yes after the fix) |
| C | `10, 20, 30` | 3 valid, 20.00, 30, 10, 0.0% | first version: Students 3, 20.00, 30, 10, 0.0% | avg 20.00 · high 30 · low 10 · pass 0.0% | manual yes; AI yes |
| D | `abc, , xyz` | "No valid marks (0-100) were given, so there are no statistics." | first version: `Error: 'abc' is not a number`; after the fix: "No valid marks to calculate statistics. Enter numbers from 0 to 100." | clear message, no crash | manual yes; AI partly (yes after the fix) |

## 3. What the AI added that I never asked for

<!-- Tech stack, UI, extra features, a pass threshold it invented, styling, etc. -->

- The stack and input modes: a Python CLI with `--file`, piped input, typed input and several separators (spaces, commas, semicolons, new lines).
- A `--pass-mark` option, a test file with 11 (later 13) unit tests, a sample `marks.txt`, exit code 1 on errors, and an extra "(3/5 scored >= 50)" on the pass-rate line.
- After the fix it also edited its sample `marks.txt` (added `abc`, `105`, `-3`) and added an "Ignored N invalid value(s)" line - not asked for.

## 4. What the AI got wrong or silently skipped

<!-- Be concrete: input, expected, actual. -->

- Case B: input `88, 47, -5, 101, abc, 73, 50, , 100`, expected 5 valid marks with average 71.60, actual `Error: mark -5 is out of range (0-100)` and no statistics - it treated every bad value as a reason to stop.
- Case D: input `abc, , xyz`, expected a clear "no valid marks" message, actual `Error: 'abc' is not a number` - no crash, but the wrong reason.
- It never printed the number of valid marks: "Students" counted all marks it accepted, and the spec asks for valid marks.

## 5. The defect I asked Rocket to fix

**Prompt I used:** "When the list has an invalid value (text, an empty value, a number below 0 or above 100), the program stops with an error and prints no statistics at all. Invalid values should be ignored instead, and the statistics calculated from the valid marks only. If no valid marks are left, print a clear message instead of the statistics. Also print the number of valid marks."

**Result:** fixed - all four cases now match (`ai/app/test_output_v2.txt`), its tests pass (13); nothing broke, but it also changed its sample `marks.txt` without being asked

**What this tells me:** the one-line prompt did not say what to do with bad input, so the AI picked the strict choice (stop with an error). One clear follow-up sentence fixed it at once: the AI's quality followed the quality of the requirement, and only testing with the four cases showed the gap.

---

## 6. Reflection (200–300 words)

Answer all four, in your own words:

1. Which parts of the work did the AI genuinely speed up?
2. Where did the AI cost you time, or give you something that looked right but was not?
3. Which of these two artefacts would you be willing to put your name on, and why?
4. What must a human engineer still be responsible for after this experiment?

<!-- Write your reflection below this line -->

**1. Which parts did the AI genuinely speed up?** The AI generated a ready program in about 30 seconds from one short prompt. When an error was found, one clarifying prompt was enough to fix it. This cut the development time a lot.

**2. Where did the AI cost time, or give something that looked right but was not?** In case B (-5, 101, abc) the program should have skipped the invalid values, but instead it stopped with an error. In case D it printed the message 'abc' is not a number instead of a message that there are no marks. The AI also added extra options, additional tests and changed the file marks.txt by itself, although this was not required.

**3. Which artefact would I put my name on, and why?** I would choose the manual version (Part 1). It is shorter, clearer and passes all four test cases right away. The fixed AI version also works correctly, but it has extra code, and I cannot explain every line of it.

**4. What must a human engineer still be responsible for?** The human is responsible for setting the requirements correctly, checking the program on different test cases and understanding the written code. Even if the AI generates a working program, the developer must make sure that it meets all the requirements. AI is a tool, and the responsibility for the final result stays with the human. Next time I will say in the prompt right away how the program must handle invalid data. I will also check not only normal cases but also edge cases, to make sure the code really works correctly.

