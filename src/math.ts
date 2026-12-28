/** Limits value to the closed range [min, max]: clamp(15, 0, 10) -> 10. Throws a RangeError when min > max. */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) throw new RangeError("min must not be greater than max");
  return Math.min(Math.max(value, min), max);
}
