import { festivalDays } from '@/config/site.ts'

/** Today, as a plain ISO date, in the visitor's own time. */
function todayIso(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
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
export function validDaysLabel(validDays: number[]): string {
  if (validDays.length === 0) return 'No day of its own'
  if (validDays.length === festivalDays.length) return 'Every day'

  return validDays
    .map((index) => festivalDays[index]?.day ?? '')
    .filter(Boolean)
    .join(' & ')
}
