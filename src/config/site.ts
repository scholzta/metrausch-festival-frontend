/** Static site metadata. Edit these to match the real festival details. */
export const site = {
  name: 'Metrausch Festival',
  tagline: 'Three days. One sacred ground. Pure electronic music.',
  description:
    'Metrausch Festival brings together artists from the techno, house and techno scene for two days of loud, uncompromising music.',
  url: 'https://metrausch-festival.de',
  location: {
    city: 'Bitterfeld-Wolfen',
    country: 'DE',
  },
  dates: {
    start: '2026-07-23',
    end: '2026-07-25',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
} as const

export type Site = typeof site
