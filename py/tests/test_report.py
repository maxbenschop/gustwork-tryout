import unittest

from tally.report import largest, median, total

ITEMS = [{"name": "desk", "cents": 25000}, {"name": "lamp", "cents": 4999}]


class ReportTest(unittest.TestCase):
    def test_total_adds_every_item(self):
        self.assertEqual(total(ITEMS), 29999)
        self.assertEqual(total([]), 0)

    def test_largest_picks_the_highest_amount(self):
        self.assertEqual(largest(ITEMS)["name"], "desk")
        self.assertIsNone(largest([]))

    def test_median_takes_the_middle_amount(self):
        self.assertEqual(median([]), 0)
        self.assertEqual(median([{"name": "a", "cents": 30}, {"name": "b", "cents": 10}, {"name": "c", "cents": 20}]), 20)
        self.assertEqual(median([{"name": "a", "cents": 10}, {"name": "b", "cents": 15}]), 12.5)


if __name__ == "__main__":
    unittest.main()
