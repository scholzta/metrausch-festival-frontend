/** Static site metadata. Edit these to match the real festival details. */
export const site = {
  name: 'Metrausch Festival',
  tagline: 'One sacred ground. Pure electronic music.',
  description:
    'Metrausch Festival brings together artists from across the techno and house scene for a long weekend of loud, uncompromising music in the woods.',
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

/**
 * Every full day of the festival, derived from the dates above.
 *
 * `dates.end` is the morning the festival ends, so it is not itself a day:
 * a festival from the 27th to the 30th runs three days and breaks up at
 * dawn on the 30th.
 */
export const festivalDays: {
  day: string
  date: string
  iso: string
}[] = (() => {
  const start = new Date(`${site.dates.start}T00:00:00Z`)
  const end = new Date(`${site.dates.end}T00:00:00Z`)
  const days: { day: string; date: string; iso: string }[] = []

  for (
    let cursor = new Date(start);
    cursor < end;
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  ) {
    days.push({
      day: cursor.toLocaleDateString('en-GB', {
        weekday: 'long',
        timeZone: 'UTC',
      }),
      date: cursor.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        timeZone: 'UTC',
      }),
      iso: cursor.toISOString().slice(0, 10),
    })
  }

  // A one-day festival has the same start and end.
  if (days.length === 0) {
    days.push({
      day: start.toLocaleDateString('en-GB', {
        weekday: 'long',
        timeZone: 'UTC',
      }),
      date: start.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        timeZone: 'UTC',
      }),
      iso: start.toISOString().slice(0, 10),
    })
  }

  return days
})()

/** The tagline with the length of the festival worked into it. */
export const festivalTagline = `${festivalDays.length} days. ${site.tagline}`
