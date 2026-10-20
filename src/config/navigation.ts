import type { RuneName } from '@/components/layout/rune-glyphs'

export interface NavItem {
  /** The key of the label in the translation files. */
  labelKey: string
  /** Route path, relative to the site root. */
  to: string
  /** Rune shown beside the label in the mobile menu. */
  rune: RuneName
}

export const navigation: NavItem[] = [
  { labelKey: 'nav.lineup', to: '/lineup', rune: 'laguz' },
  { labelKey: 'nav.timetable', to: '/timetable', rune: 'tiwaz' },
  { labelKey: 'nav.tickets', to: '/tickets', rune: 'jera' },
  { labelKey: 'nav.stages', to: '/stages', rune: 'mannaz' },
  { labelKey: 'nav.merch', to: '/merch', rune: 'ingwaz' },
  { labelKey: 'nav.faq', to: '/faq', rune: 'hagalaz' },
  { labelKey: 'nav.grimoire', to: '/grimoire', rune: 'wunjo' },
]
