/**
 * The translation files and the i18next setup.
 *
 * The English file holds every string on the site. The German file holds
 * the same keys; the ones that have not been written yet are left empty,
 * and i18next then falls back to the English text, so nothing shows up
 * blank while the translations are being made.
 */
import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import de from '@/locales/de.json'
import en from '@/locales/en.json'
import { defaultLanguage, LANGUAGE_KEY, languages } from './languages.ts'

export const resources = {
  en: { translation: en },
  de: { translation: de },
} as const

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: defaultLanguage,
    supportedLngs: languages.map((language) => language.code),
    // Only the language matters, so `de-AT` is treated as `de`.
    load: 'languageOnly',
    // An empty string in the German file means "not written yet", so the
    // English text is shown instead of a gap.
    returnEmptyString: false,
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_KEY,
      caches: ['localStorage'],
      // A browser may ask for `de-AT` or `en-US`; the site speaks `de` and
      // `en`, and nothing else.
      convertDetectedLanguage: (code: string) => code.split('-')[0] ?? code,
    },
  })

// The page says which language it is in, so that a screen reader and the
// browser both know.
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
})

document.documentElement.lang = i18n.resolvedLanguage ?? i18n.language

export default i18n
