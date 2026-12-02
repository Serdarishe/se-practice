"""Student marks statistics.

Reads a list of student marks and prints the average, highest, lowest
and pass rate.

Usage:
    python3 marks_stats.py 78 45 92 60            # marks as arguments
    python3 marks_stats.py --file marks.txt       # marks from a file
    echo "78 45 92" | python3 marks_stats.py      # marks from stdin
    python3 marks_stats.py --pass-mark 40 78 45   # custom pass mark

Marks may be separated by spaces, commas or new lines. Valid marks are
numbers from 0 to 100. A mark passes if it is >= the pass mark (default 50).
"""

import argparse
import re
import sys

DEFAULT_PASS_MARK = 50.0
MIN_MARK = 0.0
MAX_MARK = 100.0


def parse_marks(text):
    """Turn raw text into a list of floats. Raises ValueError on bad input."""
    marks = []
    for token in re.split(r"[\s,;]+", text.strip()):
        if not token:
            continue
        try:
            value = float(token)
        except ValueError:
            raise ValueError(f"'{token}' is not a number")
        if value != value or value in (float("inf"), float("-inf")):
            raise ValueError(f"'{token}' is not a valid mark")
        if not MIN_MARK <= value <= MAX_MARK:
            raise ValueError(
                f"mark {token} is out of range ({MIN_MARK:g}-{MAX_MARK:g})"
            )
        marks.append(value)
    return marks


def compute_stats(marks, pass_mark=DEFAULT_PASS_MARK):
    """Return a dict with average, highest, lowest, passed count and pass rate."""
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
        f"Students : {stats['count']}",
        f"Average  : {stats['average']:.2f}",
        f"Highest  : {stats['highest']:g}",
        f"Lowest   : {stats['lowest']:g}",
        f"Pass rate: {stats['pass_rate']:.1f}% "
        f"({stats['passed']}/{stats['count']} scored >= {pass_mark:g})",
    ])


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="Print average, highest, lowest and pass rate of student marks."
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
        if args.file:
            with open(args.file, encoding="utf-8") as fh:
                text = fh.read()
        elif args.marks:
            text = " ".join(args.marks)
        elif not sys.stdin.isatty():
            text = sys.stdin.read()
        else:
            text = input("Enter marks separated by spaces: ")

        marks = parse_marks(text)
        stats = compute_stats(marks, args.pass_mark)
    except (ValueError, OSError) as err:
        print(f"Error: {err}", file=sys.stderr)
        return 1

    print(format_report(stats, args.pass_mark))
    return 0


if __name__ == "__main__":
    sys.exit(main())
