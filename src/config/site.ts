/** Static site metadata. Edit these to match the real festival details. */
export const site = {
  name: 'Metrausch Festival',
  url: 'https://metrausch-festival.de',
  location: {
    city: 'Packebusch',
    country: 'DE',
  },
  dates: {
    start: '2027-05-27',
    end: '2027-05-30',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
} as const

export type Site = typeof site

const ROMAN_TABLE: [number, string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
]

function toRoman(value: number): string {
  let remaining = value
  let numeral = ''

  for (const [amount, glyph] of ROMAN_TABLE) {
    while (remaining >= amount) {
      numeral += glyph
      remaining -= amount
    }
  }

  return numeral
}

/** Year of the current edition, in Roman numerals. */
export const festivalYear = Number(site.dates.start.slice(0, 4))

export const festivalYearRoman = toRoman(festivalYear)

export interface FestivalDay {
  /** The date, as `2027-05-27`. */
  iso: string
  /** The date itself, at midnight UTC. */
  at: Date
}

/**
 * Every full day of the festival, derived from the dates above.
 *
 * `dates.end` is the morning the festival ends, so it is not itself a day:
 * a festival from the 27th to the 30th runs three days and breaks up at
 * dawn on the 30th.
 *
 * The names of the days are not written here — they depend on the language
 * the site is showing, so they are worked out by `useFestivalDays`.
 */
export const festivalDays: FestivalDay[] = (() => {
  const start = new Date(`${site.dates.start}T00:00:00Z`)
  const end = new Date(`${site.dates.end}T00:00:00Z`)
  const days: FestivalDay[] = []

  for (
    let cursor = new Date(start);
    cursor < end;
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  ) {
    days.push({
      iso: cursor.toISOString().slice(0, 10),
      at: new Date(cursor),
    })
  }

  // A one-day festival has the same start and end.
  if (days.length === 0) {
    days.push({
      iso: start.toISOString().slice(0, 10),
      at: new Date(start),
    })
  }

  return days
})()
