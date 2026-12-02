# Week 01 - marks statistics (Part 1)
# Usage:
#   py marks.py "85, 23, 45, 90, 92"      marks as one comma-separated argument
#   py marks.py                            reads marks.txt next to this file
import os
import sys


def parse_marks(text):
    """Return the valid marks (numbers from 0 to 100) from a comma-separated string."""
    valid = []
    for part in text.split(","):
        part = part.strip()
        if part == "":
            continue
        try:
            mark = float(part)
        except ValueError:
            continue  # text like "abc" is ignored
        if mark != mark:  # "nan" is a float too, ignore it
            continue
        if 0 <= mark <= 100:
            valid.append(mark)
    return valid


def show(mark):
    """Print a mark as given: 92 stays 92, 92.5 stays 92.5."""
    return str(int(mark)) if mark == int(mark) else str(mark)


def report(text):
    marks = parse_marks(text)
    if not marks:
        return "No valid marks (0-100) were given, so there are no statistics."
    passed = [m for m in marks if m >= 50]
    lines = [
        "Valid marks: %d" % len(marks),
        "Average:     %.2f" % (sum(marks) / len(marks)),
        "Highest:     %s" % show(max(marks)),
        "Lowest:      %s" % show(min(marks)),
        "Pass rate:   %.1f%%" % (len(passed) / len(marks) * 100),
    ]
    return "\n".join(lines)


if __name__ == "__main__":
    if len(sys.argv) > 1:
        data = sys.argv[1]
    else:
        here = os.path.dirname(os.path.abspath(__file__))
        with open(os.path.join(here, "marks.txt"), encoding="utf-8") as f:
            data = f.read().replace("\n", ",")
    print(report(data))
