import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'
import type { ComponentProps, ReactNode } from 'react'

const buttonVariants = cva('connector', {
  variants: {
    variant: { primary: '', secondary: '', quiet: '' },
  },
  defaultVariants: { variant: 'secondary' },
})

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    icon: ReactNode
    asChild?: boolean
  }

export function Button({
  className,
  variant = 'secondary',
  icon,
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      className={cn(buttonVariants({ variant }), className)}
      {...(asChild ? {} : { type: 'button' as const })}
      {...props}
    >
      <Slot.Slottable child={children}>
        {(label) => (
          <>
            <span className="connector-label">{label}</span>
            <span className="connector-bay">{icon}</span>
          </>
        )}
      </Slot.Slottable>
    </Comp>
  )
}
