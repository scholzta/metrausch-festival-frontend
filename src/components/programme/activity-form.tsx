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

export interface ActivityFormValues {
  title: string
  category: string
  description: string
  imageUrl: string
}

const emptyActivity: ActivityFormValues = {
  title: '',
  category: '',
  description: '',
  imageUrl: '',
}

interface ActivityFormProps {
  busy: boolean
  /** The activity being changed, or nothing when a new one is being added. */
  editing: ActivityFormValues | null
  onSubmit: (values: ActivityFormValues) => void
  onCancel: () => void
  onError: (message: string) => void
}

export function ActivityForm({
  busy,
  editing,
  onSubmit,
  onCancel,
  onError,
}: ActivityFormProps) {
  const [form, setForm] = useState<ActivityFormValues>(editing ?? emptyActivity)
  const [lastEditing, setLastEditing] = useState(editing)

  // When a different thing is picked for editing, start again from its values.
  if (editing !== lastEditing) {
    setLastEditing(editing)
    setForm(editing ?? emptyActivity)
  }

  const set = (key: keyof ActivityFormValues) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          {editing ? 'Change this' : 'Something to do'}
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          {editing
            ? 'Save the changes and the programme is updated.'
            : 'A workshop, a market, a game — anything that is not a set of music.'}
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
            id="activity-image"
            value={form.imageUrl}
            onChange={set('imageUrl')}
            onError={onError}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Title" id="activity-title">
              <Input
                id="activity-title"
                required
                maxLength={120}
                value={form.title}
                onChange={(event) => set('title')(event.target.value)}
                className={fieldClass}
                placeholder="Forest Bathing"
              />
            </Field>

            <Field label="Category" id="activity-category">
              <Input
                id="activity-category"
                maxLength={64}
                value={form.category}
                onChange={(event) => set('category')(event.target.value)}
                className={fieldClass}
                placeholder="Wellness"
              />
            </Field>
          </div>

          <Field label="Description" id="activity-description">
            <Textarea
              id="activity-description"
              rows={3}
              maxLength={2000}
              value={form.description}
              onChange={(event) => set('description')(event.target.value)}
              className={textareaClass}
              placeholder="What happens, and who should come?"
            />
          </Field>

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
                  : 'Add it to the programme'}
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
