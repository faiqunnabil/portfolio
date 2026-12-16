import type { ComponentProps } from 'react'

export function Table({ 'aria-label': label, ...props }: ComponentProps<'table'>) {
  return (
    <section
      data-slot="table-container"
      aria-label={label}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable region needs keyboard access
      tabIndex={0}
      className="table-scroll"
    >
      <table data-slot="table" {...props} />
    </section>
  )
}
