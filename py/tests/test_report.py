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

    def test_average_of_an_empty_list_is_zero(self):
        self.assertEqual(average([]), 0)

    def test_average_of_one_item_is_its_amount(self):
        self.assertEqual(average([{"name": "pen", "cents": 150}]), 150)

    def test_average_is_the_mean_of_the_items(self):
        self.assertEqual(average(ITEMS), 15000)

    def test_average_rounds_exact_halves_up(self):
        self.assertEqual(average([{"name": "a", "cents": 1}, {"name": "b", "cents": 2}]), 2)
        self.assertEqual(average([{"name": "a", "cents": 2}, {"name": "b", "cents": 3}]), 3)

    def test_average_rounds_below_half_down(self):
        self.assertEqual(average([{"name": "a", "cents": 1}, {"name": "b", "cents": 2}, {"name": "c", "cents": 2}]), 2)
        self.assertEqual(average([{"name": "a", "cents": 10}, {"name": "b", "cents": 11}, {"name": "c", "cents": 11}]), 11)


if __name__ == "__main__":
    unittest.main()
