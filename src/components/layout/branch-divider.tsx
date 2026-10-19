import type { SVGProps } from 'react'

/**
 * A sprig of bracken between two nav entries — a stem with a few leaves.
 */
export function BranchDivider({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M8 31V7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M8 14c-3.6 0-5.6-2-5.8-4.6 3.2-.6 5.8 1.2 5.8 4.6ZM8 21.5c3.6 0 5.6-2 5.8-4.6-3.2-.6-5.8 1.2-5.8 4.6Z"
        fill="currentColor"
      />
      <path
        d="M8 28c-2.8 0-4.4-1.5-4.6-3.6 2.5-.5 4.6 1 4.6 3.6Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  )
}
