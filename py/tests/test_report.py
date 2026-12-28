import unittest

from tally.report import average, largest, total

ITEMS = [{"name": "desk", "cents": 25000}, {"name": "lamp", "cents": 4999}]


class ReportTest(unittest.TestCase):
    def test_total_adds_every_item(self):
        self.assertEqual(total(ITEMS), 29999)
        self.assertEqual(total([]), 0)

    def test_average_is_the_rounded_mean(self):
        self.assertEqual(average([]), 0)
        self.assertEqual(average([{"name": "a", "cents": 100}, {"name": "b", "cents": 200}]), 150)
        self.assertEqual(average(ITEMS), 15000)

    def test_largest_picks_the_highest_amount(self):
        self.assertEqual(largest(ITEMS)["name"], "desk")
        self.assertIsNone(largest([]))


if __name__ == "__main__":
    unittest.main()
