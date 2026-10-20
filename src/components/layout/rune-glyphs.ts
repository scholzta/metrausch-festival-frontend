/**
 * Elder Futhark glyphs, drawn as paths rather than typed as characters so
 * they render identically everywhere — no runic font required.
 */
export const runeGlyphs = {
  /** Laguz — the staff. */
  laguz: 'M6 4v16M6 4l4 4',
  /** Tiwaz — the arrow. */
  tiwaz: 'M6 20V5M6 5 2.5 10M6 5l3.5 5',
  /** Jera — the turning. */
  jera: 'M3 5l3.5 4L3 13M9 11l-3.5 4L9 19',
  /** Mannaz — the human. */
  mannaz: 'M2.5 19V5l3.5 6 3.5-6v14M2.5 14h7',
  /** Ingwaz — the gem. */
  ingwaz: 'M6 3 9.5 12 6 21 2.5 12Z',
  /** Wunjo — the banner. */
  wunjo: 'M4 3h8v7l-4 3-4-3V3ZM4 14v7',
  /** Hagalaz — the hail. */
  hagalaz: 'M4 3v18M12 3v18M4 3l8 18',
} as const

export type RuneName = keyof typeof runeGlyphs
