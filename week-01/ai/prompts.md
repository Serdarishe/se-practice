# Part 2 - prompt log

## Tool

**Rocket (rocket.new) was not used.** This part was done from a Claude cloud session that cannot sign in to Rocket, so the AI app builder was **Claude Code** (a fresh subagent, model claude-opus-5-5), the same fallback as in Week 06 when Bolt was not available. Everything below is the real text that was sent and answered. There is no "prompt score" and no Rocket UI; Claude does not rewrite the prompt.

**One attempt was thrown away.** The first builder had access to the repository and read `week-01/README.md` with the full specification before building, so its "guesses" matched the spec on purpose. That is not what Part 2 is about, so I deleted that result and ran the builder again in an empty folder, told not to read anything else. Only the second run is used below.

## 1. The prompt I typed (exactly the README text, nothing more)

Before it, the builder got one line of setup: where to put the files, not to read other files, and to list its questions at the top of the answer.

```text
Build a small program that processes a list of student marks and prints:
average, highest, lowest, and pass rate.
```

## 2. The questions it asked

Claude did not stop to ask; it listed its questions together with the answers it assumed:

1. Pass mark? - it assumed 50, with 50 counting as a pass (and added a `--pass-mark` option).
2. Mark range? - it assumed 0-100 with decimals; anything else **stops the program with an error**.
3. Input? - command-line arguments, a file (`--file`), piped input or typed at a prompt; separated by spaces, commas, semicolons or new lines.
4. Names? - bare numbers, no student names.
5. Language? - Python 3, standard library only.

## 3. The rewritten prompt

Claude has no "enhanced prompt" step like Rocket. The closest thing is its answer with the assumptions above, pasted here word for word:

```text
I built a small Python command-line program that reads a list of student marks and prints the average, highest, lowest and pass rate. All 11 unit tests pass, and I ran it by hand with arguments, a file, piped input and bad input. Nothing was committed.

Questions I answered with my own assumptions (worth confirming with the user):
1. Pass mark: I assumed 50, and a mark equal to it counts as a pass (>= 50). It can be changed with --pass-mark.
2. Mark range: I assumed 0-100, and decimals are allowed. Anything outside that range, or any value that isn't a number, stops the program with a clear error.
3. Input: marks can be given as command-line arguments, from a text file (--file), piped in, or typed at a prompt. They can be separated by spaces, commas, semicolons or new lines.
4. Names: the marks are bare numbers with no student names.
5. Language: I used Python 3 with only the standard library.

Example run on the sample file python3 marks_stats.py --file marks.txt:
  Students : 8
  Average  : 64.25
  Highest  : 92
  Lowest   : 33
  Pass rate: 75.0% (6/8 scored >= 50)

Errors: an empty list, text, a mark outside 0-100, NaN or infinity prints an "Error: ..." message and exits with code 1.
```

**What it added that I never asked for:** a choice of stack (Python CLI), a `--pass-mark` option, `--file` and piped/typed input, 11 unit tests (`test_marks_stats.py`), a sample `marks.txt`, a "(3/5 scored >= 50)" detail on the pass-rate line, and exit code 1 for errors. It did NOT print the number of valid marks (it printed "Students" = all marks).

## 4. The four test cases on the first version

```text
$ py marks_stats.py "85, 23, 45, 90, 92"
Students : 5
Average  : 67.00
Highest  : 92
Lowest   : 23
Pass rate: 60.0% (3/5 scored >= 50)
(exit code 0)

$ py marks_stats.py "88, 47, -5, 101, abc, 73, 50, , 100"
Error: mark -5 is out of range (0-100)
(exit code 1)

$ py marks_stats.py "10, 20, 30"
Students : 3
Average  : 20.00
Highest  : 30
Lowest   : 10
Pass rate: 0.0% (0/3 scored >= 50)
(exit code 0)

$ py marks_stats.py "abc, , xyz"
Error: 'abc' is not a number
(exit code 1)
```

| Case | Input | What the app printed | Matches the spec? |
| --- | --- | --- | --- |
| A | `85, 23, 45, 90, 92` | Students 5, Average 67.00, Highest 92, Lowest 23, Pass rate 60.0% | yes (but "Students", not "valid marks") |
| B | `88, 47, -5, 101, abc, 73, 50, , 100` | `Error: mark -5 is out of range (0-100)`, no statistics | **no** - invalid marks must be ignored, not stop everything |
| C | `10, 20, 30` | Students 3, Average 20.00, Highest 30, Lowest 10, Pass rate 0.0% | yes |
| D | `abc, , xyz` | `Error: 'abc' is not a number` | **partly** - no crash, but the message talks about 'abc', not "no valid marks" |

## 5. The defect I asked it to fix (follow-up prompt)

The worst one was case B: one bad value throws away the whole list.

```text
When the list has an invalid value (text, an empty value, a number below 0 or above 100), the program stops with an error and prints no statistics at all. Invalid values should be ignored instead, and the statistics calculated from the valid marks only. If no valid marks are left, print a clear message instead of the statistics. Also print the number of valid marks.
```

**Result after the fix:**

```text
$ py marks_stats.py "85, 23, 45, 90, 92"
Valid marks: 5
Average    : 67.00
Highest    : 92
Lowest     : 23
Pass rate  : 60.0% (3/5 scored >= 50)
(exit code 0)

$ py marks_stats.py "88, 47, -5, 101, abc, 73, 50, , 100"
Ignored 4 invalid value(s): '-5', '101', 'abc', (empty)
Valid marks: 5
Average    : 71.60
Highest    : 100
Lowest     : 47
Pass rate  : 80.0% (4/5 scored >= 50)
(exit code 0)

$ py marks_stats.py "10, 20, 30"
Valid marks: 3
Average    : 20.00
Highest    : 30
Lowest     : 10
Pass rate  : 0.0% (0/3 scored >= 50)
(exit code 0)

$ py marks_stats.py "abc, , xyz"
Ignored 3 invalid value(s): 'abc', (empty), 'xyz'
Valid marks: 0
No valid marks to calculate statistics. Enter numbers from 0 to 100.
(exit code 1)
```

All four cases now match the spec, and its own tests went from 11 to 13 and pass. **Fixed.** Nothing else broke in the four cases, but it also changed something I did not ask for: it added `abc`, `105` and `-3` to its sample `marks.txt`, and it prints an extra "Ignored ... invalid value(s)" line.

## 6. Code and screenshots

- The code is in `app/` (`marks_stats.py`, `test_marks_stats.py`, `marks.txt`); the first version is in the git history (commit "AI version as first generated"), the fixed one is the current file.
- `test_output_v1.txt` and `test_output_v2.txt` are the real terminal runs above.
- `screenshots/`: three pictures. There is no Rocket window to screenshot, so each one is the real prompt, answer or terminal run drawn as a page: 1 the prompt and the first answer, 2 the first version on the four cases, 3 the fix prompt and the four cases after it.
