import type { SVGProps } from 'react'

/**
 * The Metrausch sigil: a rune inscribed in a triangle, ringed in gold.
 * Decorative only — the accessible name lives on the link that wraps it.
 */
export function BrandMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle
        cx="32"
        cy="32"
        r="30"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <circle
        cx="32"
        cy="32"
        r="26.5"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.3"
      />
      <path
        d="M32 9.5 53 47.5H11L32 9.5Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.65"
        strokeLinejoin="round"
      />
      <path
        d="M18 43V21l14 12 14-12v22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="2.5" fill="currentColor" />
    </svg>
  )
}
