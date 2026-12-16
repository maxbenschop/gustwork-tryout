"""Totals for a list of line items. An item is a dict with "name" and "cents"."""


def total(items):
    """The sum of all items, in cents."""
    return sum(item["cents"] for item in items)


def largest(items):
    """The item with the highest amount, or None for an empty list."""
    return max(items, key=lambda item: item["cents"], default=None)


def average(items):
    """The mean amount in cents, rounded half up to an integer, or 0 for an empty list."""
    if not items:
        return 0
    count = len(items)
    return (2 * total(items) + count) // (2 * count)
