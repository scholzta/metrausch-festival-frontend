/**
 * The text the staff write, in more than one language.
 *
 * A band, a ware or a question is written once, in the default language,
 * and may be written again in the others. The text that is shown is the
 * one for the language the site is in, and the one that was written
 * first when there is no translation.
 */

/** The translations of a thing, by language code and field name. */
export type Translations = Record<
  string,
  Record<string, string | null> | null | undefined
>

/**
 * The text of one field, in the language on show.
 *
 * Falls back to the text that was written first when there is no
 * translation, or when the translation has been left empty.
 */
export function localisedText(
  base: string | null | undefined,
  translations: Translations | null | undefined,
  language: string,
  field: string,
): string | null {
  const extra = translations?.[language]?.[field]

  if (typeof extra === 'string' && extra.trim() !== '') return extra

  return base ?? null
}

/**
 * The text of one field in every language, so a form can show them all.
 */
export function translationsByField(
  translations: Translations | null | undefined,
  field: string,
): Record<string, string> {
  const byLanguage: Record<string, string> = {}

  for (const [code, entry] of Object.entries(translations ?? {})) {
    const text = entry?.[field]
    if (typeof text === 'string') byLanguage[code] = text
  }

  return byLanguage
}

/**
 * The text of one field in every language, in the shape the API takes.
 *
 * A language with nothing written in it is left out, so the text that
 * was written first is shown in its place.
 */
export function translationsForField(
  byLanguage: Record<string, string>,
  field: string,
): Record<string, Record<string, string>> {
  const translations: Record<string, Record<string, string>> = {}

  for (const [code, text] of Object.entries(byLanguage)) {
    const trimmed = text.trim()
    if (trimmed) translations[code] = { [field]: trimmed }
  }

  return translations
}

/** Puts two sets of translations together, for a question and its answer. */
export function mergeTranslations(
  ...parts: Record<string, Record<string, string>>[]
): Record<string, Record<string, string>> {
  const merged: Record<string, Record<string, string>> = {}

  for (const part of parts) {
    for (const [code, fields] of Object.entries(part)) {
      merged[code] = { ...(merged[code] ?? {}), ...fields }
    }
  }

  return merged
}
