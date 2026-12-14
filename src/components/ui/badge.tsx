import { cn } from 'cn'
import type { ComponentProps } from 'react'

export function Badge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="badge"
      className={cn(
        'inline-block bg-well px-1.5 py-px font-mono text-[0.8125rem] leading-5 text-ink',
        className,
      )}
      {...props}
    />
  )
}
