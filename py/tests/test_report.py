import unittest

from tally.report import average, largest, total

ITEMS = [{"name": "desk", "cents": 25000}, {"name": "lamp", "cents": 4999}]


class ReportTest(unittest.TestCase):
    def test_total_adds_every_item(self):
        self.assertEqual(total(ITEMS), 29999)
        self.assertEqual(total([]), 0)

    def test_largest_picks_the_highest_amount(self):
        self.assertEqual(largest(ITEMS)["name"], "desk")
        self.assertIsNone(largest([]))

    def test_average_rounds_the_mean_half_up(self):
        self.assertEqual(average(ITEMS), 15000)
        self.assertEqual(average([{"name": "pen", "cents": 150}]), 150)
        self.assertEqual(average([{"name": "a", "cents": 0}, {"name": "b", "cents": 1}]), 1)

    def test_average_of_nothing_is_zero(self):
        self.assertEqual(average([]), 0)


if __name__ == "__main__":
    unittest.main()
