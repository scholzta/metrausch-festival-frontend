import type { TFunction } from 'i18next'

import { festivalDays } from '@/config/site.ts'

/** Today, as a plain ISO date, in the visitor's own time. */
function todayIso(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

/** The key of the name of each day, in the translation files. */
export const DAY_KEYS = [
  'days.thursday',
  'days.friday',
  'days.saturday',
  'days.sunday',
] as const

/** The name of one day of the festival, in the language on show. */
export function dayName(index: number, t: TFunction): string {
  const key: string | undefined = DAY_KEYS[index]
  return key ? t(key) : ''
}

/**
 * Whether a ticket is still good for one of the days it covers.
 *
 * The days are counted from Thursday, the same way the ticket kinds count
 * them, so a day pass for Friday is index 1. A ticket that covers no day of
 * its own — one bought in support of the festival — never goes stale.
 */
export function isStillValid(validDays: number[]): boolean {
  if (validDays.length === 0) return true

  const today = todayIso()

  return validDays.some((index) => {
    const day = festivalDays[index]
    return day ? day.iso >= today : false
  })
}

/** The days a ticket covers, as words. */
export function validDaysLabel(validDays: number[], t: TFunction): string {
  if (validDays.length === 0) return t('tickets.noDayOfItsOwn')
  if (validDays.length === festivalDays.length) return t('tickets.everyDay')

  return validDays
    .map((index) => dayName(index, t))
    .filter(Boolean)
    .join(' & ')
}
