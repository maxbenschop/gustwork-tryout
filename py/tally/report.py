"""Totals for a list of line items. An item is a dict with "name" and "cents"."""


def total(items):
    """The sum of all items, in cents."""
    return sum(item["cents"] for item in items)


def largest(items):
    """The item with the highest amount, or None for an empty list."""
    return max(items, key=lambda item: item["cents"], default=None)


def count(items):
    """The number of items in the list."""
    return len(items)
