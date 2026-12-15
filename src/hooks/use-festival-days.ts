import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { festivalDays, type FestivalDay } from '@/config/site'
import { localeFor } from '@/lib/locale.ts'

export interface NamedFestivalDay extends FestivalDay {
  /** The name of the weekday, in the language on show. */
  day: string
  /** The date, in the language on show. */
  date: string
}

/**
 * The days of the festival, named in the language the site is showing.
 */
export function useFestivalDays(): NamedFestivalDay[] {
  const { i18n } = useTranslation()
  const locale = localeFor(i18n.language)

 return useMemo(
  () =>
    festivalDays.map((day) => {
      const targetDate = new Date(day.at)
      return {
        ...day,
        day: new Intl.DateTimeFormat(locale, {
          weekday: 'long',
          timeZone: 'UTC',
        }).format(targetDate),
        date: new Intl.DateTimeFormat(locale, {
          day: 'numeric',
          month: 'long',
          timeZone: 'UTC',
        }).format(targetDate),
      }
    }),
  [locale],
)
}
