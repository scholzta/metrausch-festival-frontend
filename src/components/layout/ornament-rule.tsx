import type { SVGProps } from 'react'

/**
 * A horizontal rule with a lozenge at its heart and tapered ends — the
 * sort of rule that separates chapters in an illuminated manuscript.
 */
export function OrnamentRule({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 240 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M0 6h103M137 6h103"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
      <path
        d="M120 1.5 124.5 6 120 10.5 115.5 6 120 1.5Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M108 3.5 111 6l-3 2.5L105 6l3-2.5Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path
        d="M132 3.5 135 6l-3 2.5L129 6l3-2.5Z"
        fill="currentColor"
        opacity="0.4"
      />
    </svg>
  )
}
