import type { SVGProps } from 'react'

import type { OfferingSymbolName } from '@/config/offerings.ts'

/**
 * Symbols for the festival offerings, drawn in the same hand as the other
 * ornaments: a 32×32 field, one stroke weight, round caps and joins.
 */
const glyphs: Record<
  OfferingSymbolName,
  { paths: string[]; filled?: string[] }
> = {
  /* A deep sofa with cushions. */
  'relax-oasis': {
    paths: [
      'M7 25v-8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8',
      'M5 25v-4h22v4',
      'M7 21h18',
      'M13 14v7M19 14v7',
      'M8 25v3M24 25v3',
    ],
  },

  /* The bonfire. */
  bonfire: {
    paths: [
      'M16 4c4 5 2 8 0 10 2 0 4-2 4-4 3 3 5 7 5 11a9 9 0 0 1-18 0c0-5 4-9 6-13 1 2 1 4 0 5-1-3 0-6 3-9Z',
    ],
    filled: [
      'M16 27c-2 0-3.5-1.6-3.5-3.6 0-2.2 2-3.4 3.5-5.4 1.5 2 3.5 3.2 3.5 5.4 0 2-1.5 3.6-3.5 3.6Z',
    ],
  },

  /* A die on the table. */
  gaming: {
    paths: ['M16 4 28 10v12L16 28 4 22V10l12-6Z', 'M4 10l12 6 12-6M16 16v12'],
    filled: [
      'M12.5 10.5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z',
      'M19.5 16.5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z',
      'M12.5 20.5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z',
    ],
  },

  /* A tankard of ale. */
  tavern: {
    paths: [
      'M9 6h14l-1.6 19a3 3 0 0 1-3 2.8h-4.8a3 3 0 0 1-3-2.8L9 6Z',
      'M9.6 11h12.8',
      'M23 12h3a3.5 3.5 0 0 1 0 7h-2.2',
      'M13 6c0-1.6 1.4-1.8 1.4-3',
    ],
  },

  /* An anvil, and the hammer that shapes it. */
  workshops: {
    paths: [
      'M4 14h24l-5 5H9l-5-5Z',
      'M13 19h6v6h-6z',
      'M8 27h16',
      'M20 8h8M24 4v8',
    ],
  },

  /* A palette and a brush. */
  creative: {
    paths: [
      'M17 5c-7 0-12 4.6-12 10.4S10 26 15 26c1.6 0 2.2-1.2 2.2-2.4 0-1.6 1.2-2.6 3-2.6h2.4c4 0 5.4-2.4 5.4-5.4C28 9.6 23.4 5 17 5Z',
      'M11 13.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
      'M24 4l5 5-7.5 7.5-5-5L24 4Z',
    ],
  },

  /* Steam over the lake. */
  'lake-sauna': {
    paths: [
      'M11 14c0-2 2-2.4 2-4.4 0-1.6-1.4-2-1.4-3.6',
      'M16 13c0-2 2-2.4 2-4.4 0-1.6-1.4-2-1.4-3.6',
      'M21 14c0-2 2-2.4 2-4.4 0-1.6-1.4-2-1.4-3.6',
      'M4 22c2.6-2.4 4.6-2.4 7.2 0s4.6 2.4 7.2 0 4.6-2.4 7.2 0',
      'M4 27c2.6-2.4 4.6-2.4 7.2 0s4.6 2.4 7.2 0 4.6-2.4 7.2 0',
    ],
  },

  /* A lantern for the dark between the trees. */
  'quiz-adventure': {
    paths: [
      'M16 3v4',
      'M11 7h10l2.5 7.5V26a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V14.5L11 7Z',
      'M9.5 14.5h13',
      'M12 7l1 4h6l1-4',
    ],
    filled: [
      'M16 23.5c-1.6 0-2.8-1.3-2.8-2.9 0-1.8 1.6-2.7 2.8-4.3 1.2 1.6 2.8 2.5 2.8 4.3 0 1.6-1.2 2.9-2.8 2.9Z',
    ],
  },
}

export function OfferingSymbol({
  name,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { name: OfferingSymbolName }) {
  const glyph = glyphs[name]

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {glyph.paths.map((path) => (
        <path
          key={path}
          d={path}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {glyph.filled?.map((path) => (
        <path key={path} d={path} fill="currentColor" opacity="0.9" />
      ))}
    </svg>
  )
}
