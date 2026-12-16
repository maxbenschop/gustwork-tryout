import unittest

from tally.report import count, largest, total

ITEMS = [{"name": "desk", "cents": 25000}, {"name": "lamp", "cents": 4999}]


class ReportTest(unittest.TestCase):
    def test_total_adds_every_item(self):
        self.assertEqual(total(ITEMS), 29999)
        self.assertEqual(total([]), 0)

    def test_largest_picks_the_highest_amount(self):
        self.assertEqual(largest(ITEMS)["name"], "desk")
        self.assertIsNone(largest([]))

    def test_count_is_the_number_of_items(self):
        self.assertEqual(count(ITEMS), 2)
        self.assertEqual(count([]), 0)


if __name__ == "__main__":
    unittest.main()
