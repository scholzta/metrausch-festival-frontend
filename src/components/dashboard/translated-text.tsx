import { useTranslation } from 'react-i18next'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { baseLanguage } from '@/i18n/languages.ts'
import { useLanguage } from '@/hooks/use-language.ts'
import { labelClass, textareaClass } from './form-parts'

/**
 * The buttons that choose which language is being written in.
 */
export function LanguageChips({
  language,
  onChange,
}: {
  language: string
  onChange: (code: string) => void
}) {
  const { languages } = useLanguage()

  return (
    <div className="flex flex-wrap gap-1.5" role="group">
      {languages.map((entry) => (
        <button
          key={entry.code}
          type="button"
          onClick={() => onChange(entry.code)}
          aria-pressed={entry.code === language}
          className={`font-display focus-visible:outline-moss-400 rounded-none border px-2.5 py-1 text-[0.58rem] tracking-[0.18em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            entry.code === language
              ? 'border-gold-400/80 bg-gold-500/15 text-gold-200'
              : 'border-canopy-700/70 text-vellum-400/60 hover:border-moss-600 hover:text-moss-300'
          }`}
        >
          {entry.nativeName}
        </button>
      ))}
    </div>
  )
}

interface TranslatedFieldProps {
  id: string
  /** The name of the field, the same in every language. */
  label: string
  /** The text in the default language. */
  value: string
  /** The text in the other languages, by language code. */
  translations: Record<string, string>
  /** The language being written in. */
  language: string
  onLanguageChange: (code: string) => void
  onChange: (value: string) => void
  maxLength?: number
  required?: boolean
  placeholder?: string
  /** Set to false when the language is chosen further up the form. */
  showChips?: boolean
}

/**
 * A field for text that is written in more than one language.
 *
 * The default language is the one the text is written in first; the
 * others are translations, and are shown in their place when the site
 * is in that language.
 */
export function TranslatedInput({
  id,
  label,
  value,
  translations,
  language,
  onLanguageChange,
  onChange,
  maxLength,
  required,
  placeholder,
  showChips = true,
}: TranslatedFieldProps) {
  const { t } = useTranslation()
  const isBase = language === baseLanguage
  const text = isBase ? value : (translations[language] ?? '')

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={id} className={labelClass}>
          {label}
        </Label>
        {showChips && (
          <LanguageChips language={language} onChange={onLanguageChange} />
        )}
      </div>

      <Input
        id={id}
        maxLength={maxLength}
        required={required}
        value={text}
        onChange={(event) => onChange(event.target.value)}
        className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
        placeholder={placeholder}
      />

      <p className="text-vellum-400/50 text-xs">
        {isBase
          ? t('dashboard.translated.shownInDefault')
          : t('dashboard.translated.shownInOther')}
      </p>
    </div>
  )
}

export function TranslatedTextarea({
  id,
  label,
  value,
  translations,
  language,
  onLanguageChange,
  onChange,
  rows = 3,
  maxLength,
  required,
  placeholder,
  showChips = true,
}: TranslatedFieldProps & { rows?: number }) {
  const { t } = useTranslation()
  const isBase = language === baseLanguage
  const text = isBase ? value : (translations[language] ?? '')

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={id} className={labelClass}>
          {label}
        </Label>
        {showChips && (
          <LanguageChips language={language} onChange={onLanguageChange} />
        )}
      </div>

      <Textarea
        id={id}
        rows={rows}
        maxLength={maxLength}
        required={required}
        value={text}
        onChange={(event) => onChange(event.target.value)}
        className={textareaClass}
        placeholder={placeholder}
      />

      <p className="text-vellum-400/50 text-xs">
        {isBase
          ? t('dashboard.translated.shownInDefault')
          : t('dashboard.translated.shownInOther')}
      </p>
    </div>
  )
}
