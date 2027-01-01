import json
import unittest
from pathlib import Path

from tally.report import discounted_total, largest, total

ITEMS = [{"name": "desk", "cents": 25000}, {"name": "lamp", "cents": 4999}]
# Shared with the TypeScript tests, so both sides agree on the results.
DISCOUNTS = Path(__file__).parents[2] / "testdata" / "discounts.json"


class ReportTest(unittest.TestCase):
    def test_total_adds_every_item(self):
        self.assertEqual(total(ITEMS), 29999)
        self.assertEqual(total([]), 0)

    def test_largest_picks_the_highest_amount(self):
        self.assertEqual(largest(ITEMS)["name"], "desk")
        self.assertIsNone(largest([]))

    def test_discounted_total_matches_the_shared_cases(self):
        for case in json.loads(DISCOUNTS.read_text(encoding="utf-8")):
            with self.subTest(**case):
                items = [{"name": "line", "cents": cents} for cents in case["items"]]
                self.assertEqual(discounted_total(items, case["percent"]), case["expected"])

    def test_discounted_total_rejects_a_bad_percent(self):
        for percent in (-1, 100.01, 12.345, float("nan")):
            with self.subTest(percent=percent):
                with self.assertRaisesRegex(ValueError, "percent must be"):
                    discounted_total(ITEMS, percent)
        with self.assertRaisesRegex(ValueError, "percent must be"):
            discounted_total([], -1)

    def test_discounted_total_rejects_a_fraction_of_a_cent(self):
        items = [{"name": "pin", "cents": 1.5}, {"name": "clip", "cents": 1.5}]
        with self.assertRaisesRegex(ValueError, "cents must be"):
            discounted_total(items, 10)


if __name__ == "__main__":
    unittest.main()
