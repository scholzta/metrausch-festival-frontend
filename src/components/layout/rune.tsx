import type { SVGProps } from 'react'

import { runeGlyphs, type RuneName } from './rune-glyphs'

export function Rune({
  name,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { name: RuneName }) {
  return (
    <svg
      viewBox="0 0 12 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d={runeGlyphs[name]}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
