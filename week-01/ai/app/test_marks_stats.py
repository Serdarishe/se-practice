import unittest

from marks_stats import compute_stats, main, parse_marks


class ParseMarksTest(unittest.TestCase):
    def test_mixed_separators(self):
        self.assertEqual(parse_marks("10, 20\n30;40"), [10, 20, 30, 40])

    def test_decimals(self):
        self.assertEqual(parse_marks("67.5 80"), [67.5, 80])

    def test_rejects_text(self):
        with self.assertRaises(ValueError):
            parse_marks("70 abc")

    def test_rejects_out_of_range(self):
        for bad in ("-1", "101", "nan", "inf"):
            with self.assertRaises(ValueError):
                parse_marks(bad)

    def test_empty(self):
        self.assertEqual(parse_marks("   \n"), [])


class ComputeStatsTest(unittest.TestCase):
    def test_basic(self):
        s = compute_stats([78, 45, 92, 60, 33, 85, 50, 71])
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
    def test_bad_input_returns_error_code(self):
        self.assertEqual(main(["70", "x"]), 1)

    def test_ok(self):
        self.assertEqual(main(["70", "40"]), 0)


if __name__ == "__main__":
    unittest.main()
