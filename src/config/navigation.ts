import type { RuneName } from '@/components/layout/rune-glyphs'

export interface NavItem {
  label: string
  /** Route path, relative to the site root. */
  to: string
  /** Rune shown beside the label in the mobile menu. */
  rune: RuneName
}

export const navigation: NavItem[] = [
  { label: 'Lineup', to: '/lineup', rune: 'laguz' },
  { label: 'Timetable', to: '/timetable', rune: 'tiwaz' },
  { label: 'Tickets', to: '/tickets', rune: 'jera' },
  { label: 'Stages', to: '/stages', rune: 'mannaz' },
  { label: 'Merch', to: '/merch', rune: 'ingwaz' },
  { label: 'FAQ', to: '/faq', rune: 'hagalaz' },
  { label: 'Grimoire', to: '/grimoire', rune: 'wunjo' },
]
