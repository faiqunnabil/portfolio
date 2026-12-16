interface FitTextProps {
  lines: string[]
  /** Stretches one line to the height of its box. */
  tall?: boolean
}

/**
 * Giant letters that trade width with each other. The drawing inside shows until the client
 * script has measured the font, and stays when there is no script.
 */
export function FitText({ lines, tall = false }: FitTextProps) {
  return (
    <div
      aria-hidden="true"
      data-fit={lines.join('|')}
      data-tall={tall ? '' : undefined}
      className="fit"
    >
      <svg viewBox={`0 0 400 ${lines.length * 80}`} preserveAspectRatio="none">
        {lines.map((line, index) => (
          <text key={line} y={index * 80 + 72} textLength="400" lengthAdjust="spacingAndGlyphs">
            {line}
          </text>
        ))}
      </svg>
    </div>
  )
}
