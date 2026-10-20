/**
 * The languages the site speaks.
 *
 * Each entry carries the code used in the URL and in the translation
 * files, the name written in that language, and the name in the language
 * the site is currently in, so the switcher reads naturally.
 */
export interface Language {
  /** The code used by i18next and in the translation files. */
  code: string
  /** The name of the language, written in that language. */
  nativeName: string
  /** The name of the language, written in English. */
  englishName: string
}

export const languages: Language[] = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German' },
]

/** The language shown when nothing else is known. */
export const defaultLanguage = 'en'

/**
 * The language the text of a band, a ware or a question is written in
 * when there is no other.
 */
export const baseLanguage = 'en'

/**
 * The locale used for dates and numbers, for each language.
 *
 * The site has always written English dates the British way, so English
 * keeps en-GB and German uses de-DE.
 */
export const LANGUAGE_LOCALES: Record<string, string> = {
  en: 'en-GB',
  de: 'de-DE',
}

/** Where the chosen language is kept between visits. */
export const LANGUAGE_KEY = 'metrausch.language'

export function isSupported(code: string): boolean {
  return languages.some((language) => language.code === code)
}
