import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ImagePicker } from '@/components/auth/image-picker'
import { baseLanguage } from '@/i18n/languages.ts'
import { Field, fieldClass } from './form-parts'
import { TranslatedTextarea } from './translated-text'

export interface BandFormValues {
  name: string
  genre: string
  description: string
  /** The description in the other languages, by language code. */
  descriptionByLanguage: Record<string, string>
  imageUrl: string
  spotifyUrl: string
  bandcampUrl: string
  websiteUrl: string
}

const emptyBand: BandFormValues = {
  name: '',
  genre: '',
  description: '',
  descriptionByLanguage: {},
  imageUrl: '',
  spotifyUrl: '',
  bandcampUrl: '',
  websiteUrl: '',
}

interface BandFormProps {
  busy: boolean
  /** The band being changed, or nothing when a new one is being added. */
  editing: BandFormValues | null
  onSubmit: (values: BandFormValues) => void
  onCancel: () => void
  onError: (message: string) => void
}

export function BandForm({
  busy,
  editing,
  onSubmit,
  onCancel,
  onError,
}: BandFormProps) {
  const { t } = useTranslation()
  const [form, setForm] = useState<BandFormValues>(editing ?? emptyBand)
  const [lastEditing, setLastEditing] = useState(editing)
  const [language, setLanguage] = useState(baseLanguage)

  // When a different act is picked for editing, start again from its values.
  if (editing !== lastEditing) {
    setLastEditing(editing)
    setForm(editing ?? emptyBand)
  }

  const set = (key: keyof BandFormValues) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  /**
   * The description goes to the base text in the language it is written
   * in first, and to the translations in the others.
   */
  const setDescription = (value: string) =>
    setForm((current) =>
      language === baseLanguage
        ? { ...current, description: value }
        : {
            ...current,
            descriptionByLanguage: {
              ...current.descriptionByLanguage,
              [language]: value,
            },
          },
    )

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          {editing
            ? t('dashboard.bands.form.editTitle')
            : t('dashboard.bands.form.newTitle')}
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          {editing
            ? t('dashboard.bands.form.editNote')
            : t('dashboard.bands.form.newNote')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit(form)
          }}
          className="space-y-5"
        >
          <ImagePicker
            id="band-image"
            value={form.imageUrl}
            onChange={set('imageUrl')}
            onError={onError}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t('dashboard.bands.form.nameLabel')} id="band-name">
              <Input
                id="band-name"
                required
                maxLength={120}
                value={form.name}
                onChange={(event) => set('name')(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.bands.form.namePlaceholder')}
              />
            </Field>

            <Field label={t('dashboard.bands.form.genreLabel')} id="band-genre">
              <Input
                id="band-genre"
                required
                maxLength={64}
                value={form.genre}
                onChange={(event) => set('genre')(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.bands.form.genrePlaceholder')}
              />
            </Field>
          </div>

          <TranslatedTextarea
            id="band-description"
            label={t('dashboard.bands.form.descriptionLabel')}
            value={form.description}
            translations={form.descriptionByLanguage}
            language={language}
            onLanguageChange={setLanguage}
            onChange={setDescription}
            rows={3}
            maxLength={2000}
            placeholder={t('dashboard.bands.form.descriptionPlaceholder')}
          />

          <div className="grid gap-5 sm:grid-cols-3">
            <Field
              label={t('dashboard.bands.form.spotifyLabel')}
              id="band-spotify"
            >
              <Input
                id="band-spotify"
                type="url"
                value={form.spotifyUrl}
                onChange={(event) => set('spotifyUrl')(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.bands.form.urlPlaceholder')}
              />
            </Field>
            <Field
              label={t('dashboard.bands.form.bandcampLabel')}
              id="band-bandcamp"
            >
              <Input
                id="band-bandcamp"
                type="url"
                value={form.bandcampUrl}
                onChange={(event) => set('bandcampUrl')(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.bands.form.urlPlaceholder')}
              />
            </Field>
            <Field
              label={t('dashboard.bands.form.websiteLabel')}
              id="band-website"
            >
              <Input
                id="band-website"
                type="url"
                value={form.websiteUrl}
                onChange={(event) => set('websiteUrl')(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.bands.form.urlPlaceholder')}
              />
            </Field>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              type="submit"
              disabled={busy}
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 flex-1 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
              size="lg"
            >
              {busy
                ? t('dashboard.bands.form.writing')
                : editing
                  ? t('dashboard.bands.form.save')
                  : t('dashboard.bands.form.create')}
            </Button>

            {editing && (
              <Button
                type="button"
                onClick={onCancel}
                variant="ghost"
                className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                {t('dashboard.bands.form.leave')}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
