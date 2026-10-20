import { useState } from 'react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { ImagePicker } from '@/components/auth/image-picker'
import { PageHeader } from '@/components/layout/page-header'
import { ApiError } from '@/lib/api.ts'
import { createActivity, createBand } from '@/lib/programme.ts'

const fieldClass =
  'border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none'

const labelClass =
  'font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase'

export default function ProgrammePage() {
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function run<T>(
    action: () => Promise<T>,
    message: (result: T) => string,
  ) {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const result = await action()
      setNotice(message(result))
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : 'That did not take hold. Try again.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="The Programme"
          title="Add to the bill"
          note="Put an act on the line-up, or add something to do while they are here."
        />

        {notice && (
          <p
            role="status"
            className="border-moss-600/50 bg-moss-600/10 text-moss-300 mt-10 border px-4 py-3 text-sm"
          >
            {notice}
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 mt-10 border px-4 py-3 text-sm"
          >
            {error}
          </p>
        )}

        <Tabs defaultValue="band">
          <TabsList className="border-canopy-700/70 bg-canopy-900/60 mt-10 h-auto w-full rounded-none p-1">
            <TabsTrigger
              value="band"
              className="font-display flex-1 rounded-none text-[0.66rem] tracking-[0.2em] uppercase"
            >
              An act
            </TabsTrigger>
            <TabsTrigger
              value="activity"
              className="font-display flex-1 rounded-none text-[0.66rem] tracking-[0.2em] uppercase"
            >
              Something to do
            </TabsTrigger>
          </TabsList>

          <TabsContent value="band" className="mt-6">
            <BandForm
              busy={busy}
              onError={setError}
              onSubmit={(input) =>
                run(
                  () => createBand(input),
                  (band) => `${band.name} is on the bill as ${band.genre}.`,
                )
              }
            />
          </TabsContent>

          <TabsContent value="activity" className="mt-6">
            <ActivityForm
              busy={busy}
              onError={setError}
              onSubmit={(input) =>
                run(
                  () => createActivity(input),
                  (activity) =>
                    `${activity.title} has been added to the programme.`,
                )
              }
            />
          </TabsContent>
        </Tabs>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            variant="outline"
            className="border-moss-600/70 bg-canopy-900/50 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
          >
            <Link to="/moderation/schedule">Set a time and a place</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.62rem] tracking-[0.24em] uppercase"
          >
            <Link to="/lineup">See the line-up</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function BandForm({
  busy,
  onError,
  onSubmit,
}: {
  busy: boolean
  onError: (message: string) => void
  onSubmit: (input: {
    name: string
    genre: string
    description?: string
    imageUrl?: string
    spotifyUrl?: string
    bandcampUrl?: string
    websiteUrl?: string
  }) => void
}) {
  const [form, setForm] = useState({
    name: '',
    genre: '',
    description: '',
    imageUrl: '',
    spotifyUrl: '',
    bandcampUrl: '',
    websiteUrl: '',
  })

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          A new act
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          Name and genre are all that is needed. The rest can wait.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit({
              name: form.name,
              genre: form.genre,
              description: form.description || undefined,
              imageUrl: form.imageUrl || undefined,
              spotifyUrl: form.spotifyUrl || undefined,
              bandcampUrl: form.bandcampUrl || undefined,
              websiteUrl: form.websiteUrl || undefined,
            })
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
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 rounded-none"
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

          <SubmitButton busy={busy}>Put them on the bill</SubmitButton>
        </form>
      </CardContent>
    </Card>
  )
}

function ActivityForm({
  busy,
  onError,
  onSubmit,
}: {
  busy: boolean
  onError: (message: string) => void
  onSubmit: (input: {
    title: string
    category?: string
    description?: string
    imageUrl?: string
  }) => void
}) {
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    imageUrl: '',
  })

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          Something to do
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          A workshop, a market, a game — anything that is not a set of music.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit({
              title: form.title,
              category: form.category || undefined,
              description: form.description || undefined,
              imageUrl: form.imageUrl || undefined,
            })
          }}
          className="space-y-5"
        >
          <ImagePicker
            id="activity-image"
            value={form.imageUrl}
            onChange={(imageUrl) =>
              setForm((current) => ({ ...current, imageUrl }))
            }
            onError={onError}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Title" id="activity-title">
              <Input
                id="activity-title"
                required
                maxLength={120}
                value={form.title}
                onChange={(event) =>
                  setForm((c) => ({ ...c, title: event.target.value }))
                }
                className={fieldClass}
                placeholder="Forest Bathing"
              />
            </Field>

            <Field label="Category" id="activity-category">
              <Input
                id="activity-category"
                maxLength={64}
                value={form.category}
                onChange={(event) =>
                  setForm((c) => ({ ...c, category: event.target.value }))
                }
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
              onChange={(event) =>
                setForm((c) => ({ ...c, description: event.target.value }))
              }
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 rounded-none"
              placeholder="What happens, and who should come?"
            />
          </Field>

          <SubmitButton busy={busy}>Add it to the programme</SubmitButton>
        </form>
      </CardContent>
    </Card>
  )
}

function Field({
  label,
  id,
  children,
}: {
  label: string
  id: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={labelClass}>
        {label}
      </Label>
      {children}
    </div>
  )
}

function SubmitButton({
  busy,
  children,
}: {
  busy: boolean
  children: React.ReactNode
}) {
  return (
    <Button
      type="submit"
      disabled={busy}
      className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
      size="lg"
    >
      {busy ? 'Writing…' : children}
    </Button>
  )
}
