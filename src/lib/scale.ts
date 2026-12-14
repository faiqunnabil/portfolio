/** Position of a value on a scale that starts at zero, as a percentage. */
export function percentOf(value: number, max: number) {
  if (!(max > 0 && value >= 0 && value <= max)) {
    throw new RangeError(`${value} is outside the scale 0 to ${max}`)
  }
  return Math.round((value / max) * 10_000) / 100
}
