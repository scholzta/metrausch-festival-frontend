/**
 * The locale used for dates and numbers.
 *
 * The language of the site decides how things are written: the English of
 * the site has always been the British kind, and German is German.
 */
import { LANGUAGE_LOCALES, defaultLanguage } from '@/i18n/languages.ts'

export function localeFor(language: string | undefined): string {
  const base = (language ?? defaultLanguage).split('-')[0] ?? defaultLanguage
  return LANGUAGE_LOCALES[base] ?? 'en-GB'
}
