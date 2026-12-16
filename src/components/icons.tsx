export function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M0 8h19M12 1l7 7-7 7" />
    </svg>
  )
}

export function ThemeIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
    </svg>
  )
}

export function MotionIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <path className="when-playing" d="M3 1h4v16H3zM11 1h4v16h-4z" />
      <path className="when-paused" d="M4 1l13 8-13 8z" />
    </svg>
  )
}
