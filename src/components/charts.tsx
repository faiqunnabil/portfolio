import { percentOf } from '~/lib/scale'

interface Bar {
  label: string
  value: number
  display: string
  baseline?: boolean
}

interface BarChartProps {
  title: string
  max: number
  bars: Bar[]
}

export function BarChart({ title, max, bars }: BarChartProps) {
  return (
    <figure>
      <figcaption className="mb-3 text-[0.9375rem]">{title}</figcaption>
      <ul className="grid gap-3">
        {bars.map(({ label, value, display, baseline }) => (
          <li key={label}>
            <p className="flex items-baseline justify-between gap-4">
              <span className="text-ink-soft text-[0.9375rem]">{label}</span>{' '}
              <strong className="text-xl">{display}</strong>
            </p>
            <div aria-hidden="true" className="bar-track">
              <div
                className="bar-fill"
                data-tone={baseline ? 'baseline' : undefined}
                style={{ width: `${percentOf(value, max)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  )
}

interface RangeRow {
  label: string
  fastest: number
  median: number
  average: number
  slowest: number
}

const RANGE_TICKS = [0, 60, 120, 180]
const RANGE_MAX = 180

/** Each row carries its four values as text in the table next to the chart. */
export function RangeChart({ title, rows }: { title: string; rows: RangeRow[] }) {
  return (
    <figure>
      <figcaption className="mb-2 text-[0.9375rem]">{title}</figcaption>
      <ul aria-hidden="true" className="text-ink-soft mb-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <li>Circle: fastest and slowest</li>
        <li>Bar: median</li>
        <li>Yellow: average</li>
      </ul>
      <div aria-hidden="true" className="grid gap-x-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
        {rows.map(({ label, fastest, median, average, slowest }) => (
          <div key={label} className="contents">
            <span className="self-center pt-2 text-[0.9375rem] sm:pt-0">{label}</span>
            <div className="range-plot">
              <span
                className="range-line"
                style={{
                  left: `${percentOf(fastest, RANGE_MAX)}%`,
                  width: `${percentOf(slowest - fastest, RANGE_MAX)}%`,
                }}
              />
              {(
                [
                  ['end', fastest],
                  ['end', slowest],
                  ['median', median],
                  ['average', average],
                ] as const
              ).map(([mark, value]) => (
                <span
                  key={`${mark}-${value}`}
                  className="range-mark"
                  data-mark={mark}
                  style={{ left: `${percentOf(value, RANGE_MAX)}%` }}
                />
              ))}
            </div>
          </div>
        ))}
        <span className="hidden sm:block" />
        <div className="text-ink-soft relative h-6 font-mono text-sm">
          {RANGE_TICKS.map((tick) => (
            <span
              key={tick}
              className="absolute top-1 -translate-x-1/2 whitespace-nowrap first:translate-x-0 last:-translate-x-full"
              style={{ left: `${percentOf(tick, RANGE_MAX)}%` }}
            >
              {tick} s
            </span>
          ))}
        </div>
      </div>
    </figure>
  )
}

interface TimelineBarProps {
  start: number
  end: number
  months: number
}

export function TimelineBar({ start, end, months }: TimelineBarProps) {
  return (
    <div aria-hidden="true" className="timeline" style={{ '--months': months }}>
      <span style={{ gridColumn: `${start} / ${end}` }} />
    </div>
  )
}
