import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ImagePicker } from '@/components/auth/image-picker'
import { Field, fieldClass, textareaClass } from './form-parts'

export interface BandFormValues {
  name: string
  genre: string
  description: string
  imageUrl: string
  spotifyUrl: string
  bandcampUrl: string
  websiteUrl: string
}

const emptyBand: BandFormValues = {
  name: '',
  genre: '',
  description: '',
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
  const [form, setForm] = useState<BandFormValues>(editing ?? emptyBand)
  const [lastEditing, setLastEditing] = useState(editing)

  // When a different act is picked for editing, start again from its values.
  if (editing !== lastEditing) {
    setLastEditing(editing)
    setForm(editing ?? emptyBand)
  }

  const set = (key: keyof BandFormValues) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          {editing ? 'Change this act' : 'A new act'}
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          {editing
            ? 'Save the changes and the line-up is updated.'
            : 'Name and genre are all that is needed. The rest can wait.'}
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
            <Field label="Name" id="band-name">
              <Input
                id="band-name"
                required
                maxLength={120}
                value={form.name}
                onChange={(event) => set('name')(event.target.value)}
                className={fieldClass}
                placeholder="Who is playing?"
              />
            </Field>

            <Field label="Genre" id="band-genre">
              <Input
                id="band-genre"
                required
                maxLength={64}
                value={form.genre}
                onChange={(event) => set('genre')(event.target.value)}
                className={fieldClass}
                placeholder="Techno"
              />
            </Field>
          </div>

          <Field label="Description" id="band-description">
            <Textarea
              id="band-description"
              rows={3}
              maxLength={2000}
              value={form.description}
              onChange={(event) => set('description')(event.target.value)}
              className={textareaClass}
              placeholder="A few words about them."
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Spotify" id="band-spotify">
              <Input
                id="band-spotify"
                type="url"
                value={form.spotifyUrl}
                onChange={(event) => set('spotifyUrl')(event.target.value)}
                className={fieldClass}
                placeholder="https://…"
              />
            </Field>
            <Field label="Bandcamp" id="band-bandcamp">
              <Input
                id="band-bandcamp"
                type="url"
                value={form.bandcampUrl}
                onChange={(event) => set('bandcampUrl')(event.target.value)}
                className={fieldClass}
                placeholder="https://…"
              />
            </Field>
            <Field label="Website" id="band-website">
              <Input
                id="band-website"
                type="url"
                value={form.websiteUrl}
                onChange={(event) => set('websiteUrl')(event.target.value)}
                className={fieldClass}
                placeholder="https://…"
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
                ? 'Writing…'
                : editing
                  ? 'Save the changes'
                  : 'Put them on the bill'}
            </Button>

            {editing && (
              <Button
                type="button"
                onClick={onCancel}
                variant="ghost"
                className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                Leave it be
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
