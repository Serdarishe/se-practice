import io
import unittest
from contextlib import redirect_stdout

from marks_stats import EMPTY, compute_stats, main, parse_marks


def run(argv):
    buf = io.StringIO()
    with redirect_stdout(buf):
        code = main(argv)
    return code, buf.getvalue()


class ParseMarksTest(unittest.TestCase):
    def test_mixed_separators(self):
        self.assertEqual(parse_marks("10, 20\n30;40 50"), ([10, 20, 30, 40, 50], []))

    def test_decimals(self):
        self.assertEqual(parse_marks("67.5 80"), ([67.5, 80], []))

    def test_ignores_text(self):
        self.assertEqual(parse_marks("70 abc"), ([70], ["abc"]))

    def test_ignores_out_of_range_and_special(self):
        marks, ignored = parse_marks("-1 101 nan inf 0 100")
        self.assertEqual(marks, [0, 100])
        self.assertEqual(ignored, ["-1", "101", "nan", "inf"])

    def test_ignores_empty_value(self):
        self.assertEqual(parse_marks("70,,80"), ([70, 80], [EMPTY]))
        self.assertEqual(parse_marks("70, ,80"), ([70, 80], [EMPTY]))

    def test_no_input(self):
        self.assertEqual(parse_marks("   \n"), ([], []))


class ComputeStatsTest(unittest.TestCase):
    def test_basic(self):
        s = compute_stats([78, 45, 92, 60, 33, 85, 50, 71])
        self.assertEqual(s["count"], 8)
        self.assertAlmostEqual(s["average"], 64.25)
        self.assertEqual(s["highest"], 92)
        self.assertEqual(s["lowest"], 33)
        self.assertEqual(s["passed"], 6)  # 50 counts as a pass
        self.assertAlmostEqual(s["pass_rate"], 75.0)

    def test_single_mark(self):
        s = compute_stats([49])
        self.assertEqual((s["highest"], s["lowest"], s["pass_rate"]), (49, 49, 0))

    def test_custom_pass_mark(self):
        self.assertAlmostEqual(compute_stats([40, 45, 60], 40)["pass_rate"], 100)

    def test_empty_raises(self):
        with self.assertRaises(ValueError):
            compute_stats([])


class MainTest(unittest.TestCase):
    def test_invalid_values_ignored_stats_still_printed(self):
        code, out = run(["70", "abc", "", "-5", "101", "40"])
        self.assertEqual(code, 0)
        self.assertIn("Ignored 4 invalid value(s)", out)
        self.assertIn("Valid marks: 2", out)
        self.assertIn("Average    : 55.00", out)
        self.assertIn("Highest    : 70", out)
        self.assertIn("Lowest     : 40", out)
        self.assertIn("Pass rate  : 50.0%", out)

    def test_no_valid_marks(self):
        code, out = run(["abc", "200", ""])
        self.assertEqual(code, 1)
        self.assertIn("Ignored 3 invalid value(s)", out)
        self.assertIn("Valid marks: 0", out)
        self.assertIn("No valid marks", out)
        self.assertNotIn("Average", out)

    def test_ok(self):
        code, out = run(["70", "40"])
        self.assertEqual(code, 0)
        self.assertNotIn("Ignored", out)
        self.assertIn("Valid marks: 2", out)


if __name__ == "__main__":
    unittest.main()
