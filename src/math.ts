/** Limits a value to [min, max]: (12, 0, 10) -> 10. Throws a RangeError if min > max. */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) throw new RangeError("min must not be greater than max");
  return Math.min(Math.max(value, min), max);
}
