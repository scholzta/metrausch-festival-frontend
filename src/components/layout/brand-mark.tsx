import type { SVGProps } from 'react'

/**
 * The Metrausch sigil: a world tree inscribed in a ring — roots below,
 * branches above, and the gold of the sun caught in the leaves.
 * Decorative only; the accessible name lives on the link that wraps it.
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
      {/* the ring */}
      <circle
        cx="32"
        cy="32"
        r="29.5"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.45"
      />

      {/* roots, spreading into the loam */}
      <path
        d="M32 45v7M32 52c-4 0-7-1.6-9-4.2M32 52c4 0 7-1.6 9-4.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* trunk */}
      <path
        d="M29 46V25M35 46V25"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* branches */}
      <path
        d="M32 37 22 29M32 42 42 33M32 31 25 23M32 31l7-8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* three leaves, catching what light there is */}
      <path
        d="M22 29c-4.2 0-6.6-2.4-6.8-5.6 4-.7 6.8 1.2 6.8 5.6Z"
        fill="currentColor"
      />
      <path
        d="M42 33c4.2 0 6.6-2.4 6.8-5.6-4-.7-6.8 1.2-6.8 5.6Z"
        fill="currentColor"
      />
      <path
        d="M25 23c-3.8 0-6-2.2-6.2-5.2 3.7-.6 6.2 1.1 6.2 5.2Z"
        fill="currentColor"
        opacity="0.85"
      />

      {/* the sun caught at the crown */}
      <circle cx="32" cy="13" r="2.4" fill="currentColor" />
    </svg>
  )
}
