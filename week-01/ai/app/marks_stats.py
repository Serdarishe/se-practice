"""Student marks statistics.

Reads a list of student marks and prints the number of valid marks, the
average, highest, lowest and pass rate.

Usage:
    python3 marks_stats.py 78 45 92 60            # marks as arguments
    python3 marks_stats.py --file marks.txt       # marks from a file
    echo "78, 45, 92" | python3 marks_stats.py    # marks from stdin
    python3 marks_stats.py --pass-mark 40 78 45   # custom pass mark

Marks may be separated by spaces, commas, semicolons or new lines. Valid
marks are numbers from 0 to 100. Invalid values (text, empty values, numbers
outside 0-100) are ignored and listed; statistics use the valid marks only.
A mark passes if it is >= the pass mark (default 50).
"""

import argparse
import math
import re
import sys

DEFAULT_PASS_MARK = 50.0
MIN_MARK = 0.0
MAX_MARK = 100.0
EMPTY = "(empty)"


def split_values(text):
    """Split raw text into value strings. Empty fields become ''."""
    values = []
    for field in re.split(r"[,;\n]", text.strip()):
        parts = field.split()
        values.extend(parts if parts else [""])
    return values


def split_args(args):
    """Split command-line arguments; an empty argument is an empty value."""
    values = []
    for arg in args:
        values.extend(split_values(arg) if arg.strip() else [""])
    return values


def parse_marks(text):
    """Return (valid_marks, ignored_values) from raw text."""
    if text.strip() == "":
        return [], []  # no input at all is not an "ignored value"
    return parse_values(split_values(text))


def parse_values(values):
    """Return (valid_marks, ignored_values). Never raises on bad values."""
    valid, ignored = [], []
    for token in values:
        try:
            value = float(token)
        except ValueError:
            ignored.append(token or EMPTY)
            continue
        if math.isfinite(value) and MIN_MARK <= value <= MAX_MARK:
            valid.append(value)
        else:
            ignored.append(token)
    return valid, ignored


def compute_stats(marks, pass_mark=DEFAULT_PASS_MARK):
    """Return a dict with count, average, highest, lowest, passed and pass rate."""
    if not marks:
        raise ValueError("no marks given")
    passed = sum(1 for m in marks if m >= pass_mark)
    return {
        "count": len(marks),
        "average": sum(marks) / len(marks),
        "highest": max(marks),
        "lowest": min(marks),
        "passed": passed,
        "pass_rate": passed / len(marks) * 100,
    }


def format_report(stats, pass_mark=DEFAULT_PASS_MARK):
    return "\n".join([
        f"Valid marks: {stats['count']}",
        f"Average    : {stats['average']:.2f}",
        f"Highest    : {stats['highest']:g}",
        f"Lowest     : {stats['lowest']:g}",
        f"Pass rate  : {stats['pass_rate']:.1f}% "
        f"({stats['passed']}/{stats['count']} scored >= {pass_mark:g})",
    ])


def format_ignored(ignored):
    shown = ", ".join(repr(v) if v != EMPTY else v for v in ignored)
    return f"Ignored {len(ignored)} invalid value(s): {shown}"


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="Print count, average, highest, lowest and pass rate of student marks."
    )
    parser.add_argument("marks", nargs="*", help="marks, e.g. 78 45 92")
    parser.add_argument("-f", "--file", help="read marks from a text file")
    parser.add_argument(
        "-p", "--pass-mark", type=float, default=DEFAULT_PASS_MARK,
        help=f"minimum mark to pass (default {DEFAULT_PASS_MARK:g})",
    )
    args = parser.parse_args(argv)

    if args.marks and args.file:
        parser.error("give marks as arguments or with --file, not both")

    try:
        if args.marks:
            marks, ignored = parse_values(split_args(args.marks))
        else:
            if args.file:
                with open(args.file, encoding="utf-8") as fh:
                    text = fh.read()
            elif not sys.stdin.isatty():
                text = sys.stdin.read()
            else:
                text = input("Enter marks separated by spaces: ")
            marks, ignored = parse_marks(text)
    except (OSError, EOFError) as err:
        print(f"Error: could not read marks: {err}", file=sys.stderr)
        return 1

    if ignored:
        print(format_ignored(ignored))

    if not marks:
        print("Valid marks: 0")
        print("No valid marks to calculate statistics. "
              f"Enter numbers from {MIN_MARK:g} to {MAX_MARK:g}.")
        return 1

    print(format_report(compute_stats(marks, args.pass_mark), args.pass_mark))
    return 0


if __name__ == "__main__":
    sys.exit(main())
