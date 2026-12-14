import { cn } from 'cn'
import type { ReactNode } from 'react'

interface IconProps {
  className?: string
}

function Glyph({ name, className, children }: IconProps & { name: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      className={cn(`icon icon-${name}`, className)}
    >
      {children}
    </svg>
  )
}

export function ArrowIcon(props: IconProps) {
  return (
    <Glyph name="arrow" {...props}>
      <path data-part="" d="M3 9h10M9 4.5 13.5 9 9 13.5" />
    </Glyph>
  )
}

export function ExternalIcon(props: IconProps) {
  return (
    <Glyph name="external" {...props}>
      <path d="M7 4H3v11h11v-4" />
      <path data-part="" d="M8.5 9.5 14.5 3.5M10 3h5v5" />
    </Glyph>
  )
}

export function DownloadIcon(props: IconProps) {
  return (
    <Glyph name="download" {...props}>
      <path d="M3 11.5V15h12v-3.5" />
      <path data-part="" d="M9 2.5v7M5.5 7 9 10.5 12.5 7" />
    </Glyph>
  )
}

export function MailIcon(props: IconProps) {
  return (
    <Glyph name="mail" {...props}>
      <path d="M2.5 4h13v10h-13z" />
      <path data-part="" d="M3 5 9 9.5 15 5" />
    </Glyph>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <Glyph name="check" {...props}>
      <path d="M3.5 9.5 7.5 13.5 14.5 5" />
    </Glyph>
  )
}

export function SunIcon(props: IconProps) {
  return (
    <Glyph name="sun" {...props}>
      <circle cx="9" cy="9" r="2.75" />
      <path d="M9 2v.5M9 15.5v.5M2 9h.5M15.5 9h.5M4 4l.4.4M13.6 13.6l.4.4M4 14l.4-.4M13.6 4.4 14 4" />
    </Glyph>
  )
}

export function MoonIcon(props: IconProps) {
  return (
    <Glyph name="moon" {...props}>
      <path d="M14.5 10.8A6 6 0 0 1 7.2 3.5a6 6 0 1 0 7.3 7.3Z" strokeLinejoin="round" />
    </Glyph>
  )
}
