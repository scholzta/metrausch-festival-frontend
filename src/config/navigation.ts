import type { RuneName } from '@/components/layout/rune-glyphs'

export interface NavItem {
  label: string
  href: string
  /** Rune shown beside the label in the mobile menu. */
  rune: RuneName
}

export const navigation: NavItem[] = [
  { label: 'Lineup', href: '#lineup', rune: 'laguz' },
  { label: 'Timetable', href: '#timetable', rune: 'tiwaz' },
  { label: 'Stages', href: '#stages', rune: 'jera' },
  { label: 'Merch', href: '#merch', rune: 'mannaz' },
  { label: 'Grimoire', href: '#grimoire', rune: 'ingwaz' },
]
