"""Totals for a list of line items. An item is a dict with "name" and "cents"."""


def total(items):
    """The sum of all items, in cents."""
    return sum(item["cents"] for item in items)


def discounted_total(items, percent):
    """The sum of all items after taking `percent` off each one, in cents.

    Each line is discounted and rounded before summing. Halves round up, or away from zero for
    negative amounts. Raises ValueError unless every "cents" is an int and `percent` is from 0
    to 100 with at most two decimals.
    """
    # Checked here, so an empty invoice with a bad percent still fails.
    # The range comes first: round(nan) raises its own error.
    if not 0 <= percent <= 100:
        raise ValueError("percent must be from 0 to 100 with at most two decimals")
    bp = round(percent * 100)  # basis points, so the price maths stays in integers
    if bp / 100 != percent:
        raise ValueError("percent must be from 0 to 100 with at most two decimals")
    return sum(_discounted_line(item["cents"], bp) for item in items)


def _discounted_line(cents, bp):
    """The price of one line after taking `bp` basis points off, in cents."""
    # Checked per line: 1.5 + 1.5 would hide behind a whole sum.
    if not isinstance(cents, int):
        raise ValueError("cents must be a whole number")
    rounded = (abs(cents) * (10000 - bp) + 5000) // 10000
    return -rounded if cents < 0 else rounded


def largest(items):
    """The item with the highest amount, or None for an empty list."""
    return max(items, key=lambda item: item["cents"], default=None)
