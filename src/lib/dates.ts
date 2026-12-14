const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

/** Months since year 0, so that two 'YYYY-MM' values can be subtracted. */
export function monthIndex(value: string) {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value)
  if (!match) throw new Error(`Expected YYYY-MM, got "${value}"`)
  return Number(match[1]) * 12 + Number(match[2]) - 1
}

export function formatMonth(value: string) {
  const index = monthIndex(value)
  return `${MONTHS[index % 12]} ${Math.floor(index / 12)}`
}

/** 1-based CSS grid columns for a role on a timeline with one column per month. */
export function timelineColumns(
  start: string,
  end: string | null,
  range: { from: string; to: string },
) {
  const from = monthIndex(range.from)
  return {
    start: monthIndex(start) - from + 1,
    end: monthIndex(end ?? range.to) - from + 2,
  }
}
