"""Totals for a list of line items. An item is a dict with "name" and "cents"."""

import statistics


def total(items):
    """The sum of all items, in cents."""
    return sum(item["cents"] for item in items)


def largest(items):
    """The item with the highest amount, or None for an empty list."""
    return max(items, key=lambda item: item["cents"], default=None)


def median(items):
    """The median amount in cents, or 0 for an empty list. An even count gives the mean of the middle two."""
    if not items:
        return 0
    return statistics.median(item["cents"] for item in items)
