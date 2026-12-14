import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'

const buttonVariants = cva('', {
  variants: { variant: { solid: 'btn', link: 'go' } },
  defaultVariants: { variant: 'solid' },
})

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }

export function Button({ className, variant, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant }), className)}
      {...(asChild ? {} : { type: 'button' as const })}
      {...props}
    />
  )
}
