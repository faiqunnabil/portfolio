import { cn } from 'cn'
import type { ComponentProps } from 'react'

export function Table({ className, 'aria-label': label, ...props }: ComponentProps<'table'>) {
  return (
    <section
      data-slot="table-container"
      aria-label={label}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable region needs keyboard access
      tabIndex={0}
      className="table-scroll w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn('w-full border-y-[1.5px] border-ink text-[0.9375rem]', className)}
        {...props}
      />
    </section>
  )
}

export function TableHeader({ className, ...props }: ComponentProps<'thead'>) {
  return (
    <thead
      data-slot="table-header"
      className={cn('border-b border-ink text-left align-bottom', className)}
      {...props}
    />
  )
}

export function TableRow({ className, ...props }: ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn('border-b border-rule last:border-0', className)}
      {...props}
    />
  )
}

export function TableHead({ className, ...props }: ComponentProps<'th'>) {
  return (
    <th
      data-slot="table-head"
      className={cn('py-2.5 pr-4 sm:pr-6 text-left font-bold last:pr-0', className)}
      {...props}
    />
  )
}

export function TableCell({ className, ...props }: ComponentProps<'td'>) {
  return (
    <td
      data-slot="table-cell"
      className={cn('py-2.5 pr-4 sm:pr-6 tabular-nums last:pr-0', className)}
      {...props}
    />
  )
}
