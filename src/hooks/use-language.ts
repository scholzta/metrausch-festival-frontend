import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'

import { defaultLanguage, languages } from '@/i18n/languages.ts'

/**
 * The language the site is showing, and the way to change it.
 */
export function useLanguage() {
  const { i18n, t } = useTranslation()

  const language = i18n.resolvedLanguage ?? i18n.language ?? defaultLanguage

  const setLanguage = useCallback(
    (code: string) => {
      void i18n.changeLanguage(code)
    },
    [i18n],
  )

  return { language, setLanguage, languages, t }
}
