import type { SVGProps } from 'react'

/**
 * A creeping vine with leaves, the way a chapter might be separated in a
 * herbal or a bestiary.
 */
export function OrnamentRule({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 240 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M0 8c18 0 26-4 38-4s18 4 34 4 20-4 34-4"
        stroke="currentColor"
        strokeWidth="1.3"
        opacity="0.5"
      />
      <path
        d="M240 8c-18 0-26-4-38-4s-18 4-34 4-20-4-34-4"
        stroke="currentColor"
        strokeWidth="1.3"
        opacity="0.5"
      />
      {/* leaves along the stems */}
      <path
        d="M14 5.6c-3.2 0-5-1.9-5.2-4.4 3-.5 5.2.9 5.2 4.4ZM32 8.4c3.2 0 5-1.9 5.2-4.4-3-.5-5.2.9-5.2 4.4ZM208 5.6c-3.2 0-5-1.9-5.2-4.4 3-.5 5.2.9 5.2 4.4ZM226 8.4c3.2 0 5-1.9 5.2-4.4-3-.5-5.2.9-5.2 4.4Z"
        fill="currentColor"
        opacity="0.75"
      />
      {/* the bud at the heart */}
      <path
        d="M120 3.4c4.4 0 7.2 2.5 7.2 5.6s-2.8 5.6-7.2 5.6-7.2-2.5-7.2-5.6 2.8-5.6 7.2-5.6Z"
        fill="currentColor"
      />
      <path
        d="M120 3.4c0-2.2.9-3.5 2.6-4.1"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  )
}
