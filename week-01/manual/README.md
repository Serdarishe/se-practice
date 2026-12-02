# Marks statistics (Part 1)

Python 3, standard library only.

How to run (Windows):

    py marks.py "85, 23, 45, 90, 92"

Without an argument it reads `marks.txt` (one comma-separated list; new lines also work as separators):

    py marks.py

Rules: a valid mark is a number from 0 to 100; anything else (text, empty, -5, 101) is ignored.
A mark passes if it is >= 50. With no valid marks it prints a message instead of statistics.

The real output for the four test cases of the README is in `test_output.txt`.
