import type { SVGProps } from 'react'

/** A lozenge between two hairlines — the divider between nav entries. */
export function RuneDivider({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 10 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M5 0v7M5 17v7"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.45"
      />
      <path d="M5 9 7 12l-2 3-2-3 2-3Z" fill="currentColor" />
    </svg>
  )
}
