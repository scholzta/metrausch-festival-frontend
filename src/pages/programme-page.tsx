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
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import {
  createActivity,
  createBand,
  createSlot,
  LOCATION_NAMES,
  type LocationType,
  type ProgrammeOptions,
} from '@/lib/programme.ts'
import { festivalDays } from '@/config/site.ts'

type Tab = 'band' | 'activity' | 'slot'

const fieldClass =
  'border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none'

const labelClass =
  'font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase'

export default function ProgrammePage() {
  const [tab, setTab] = useState<Tab>('band')
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const options = useApi<{ data: ProgrammeOptions }>('/staff/options')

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
      // The list of acts has changed, so pull it again.
      options.reload()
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
          note="Put an act on the line-up, add something to do, or set a time and a place."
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

        <Tabs value={tab} onValueChange={(value) => setTab(value as Tab)}>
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
            <TabsTrigger
              value="slot"
              className="font-display flex-1 rounded-none text-[0.66rem] tracking-[0.2em] uppercase"
            >
              A time and a place
            </TabsTrigger>
          </TabsList>

          <TabsContent value="band" className="mt-6">
            <BandForm
              busy={busy}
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
              onSubmit={(input) =>
                run(
                  () => createActivity(input),
                  (activity) =>
                    `${activity.title} has been added to the programme.`,
                )
              }
            />
          </TabsContent>

          <TabsContent value="slot" className="mt-6">
            <SlotForm
              busy={busy}
              options={options.data?.data}
              loading={options.loading}
              onSubmit={(input) =>
                run(
                  () => createSlot(input),
                  (slot) => {
                    const what = slot.band?.name ?? slot.activity?.title
                    return `${what} is set for ${formatSlot(slot.startTime)} at ${LOCATION_NAMES[slot.location]}.`
                  },
                )
              }
            />
          </TabsContent>
        </Tabs>

        <p className="text-vellum-400/60 mt-10 text-center text-sm italic">
          Changes show on the site straight away.{' '}
          <Link
            to="/lineup"
            className="text-gold-400 underline-offset-4 hover:underline"
          >
            See the line-up
          </Link>
          .
        </p>
      </div>
    </section>
  )
}

function BandForm({
  busy,
  onSubmit,
}: {
  busy: boolean
  onSubmit: (input: {
    name: string
    genre: string
    description?: string
    spotifyUrl?: string
    bandcampUrl?: string
    websiteUrl?: string
  }) => void
}) {
  const [form, setForm] = useState({
    name: '',
    genre: '',
    description: '',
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
              spotifyUrl: form.spotifyUrl || undefined,
              bandcampUrl: form.bandcampUrl || undefined,
              websiteUrl: form.websiteUrl || undefined,
            })
          }}
          className="space-y-5"
        >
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
  onSubmit,
}: {
  busy: boolean
  onSubmit: (input: {
    title: string
    category?: string
    description?: string
  }) => void
}) {
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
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
            })
          }}
          className="space-y-5"
        >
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

function SlotForm({
  busy,
  options,
  loading,
  onSubmit,
}: {
  busy: boolean
  options: ProgrammeOptions | undefined
  loading: boolean
  onSubmit: (input: {
    eventType: 'BAND' | 'ACTIVITY'
    location: LocationType
    startTime: string
    endTime: string
    bandId?: string
    activityId?: string
  }) => void
}) {
  const [eventType, setEventType] = useState<'BAND' | 'ACTIVITY'>('BAND')
  const [bandId, setBandId] = useState('')
  const [activityId, setActivityId] = useState('')
  const [location, setLocation] = useState<LocationType>('MAIN_STAGE')
  const [date, setDate] = useState(festivalDays[0]?.iso ?? '')
  const [startTime, setStartTime] = useState('20:00')
  const [endTime, setEndTime] = useState('21:30')

  const days = festivalDays

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          A time and a place
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          Put something on one of the four stages.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit({
              eventType,
              location,
              ...slotTimes(date, startTime, endTime),
              ...(eventType === 'BAND' ? { bandId } : { activityId }),
            })
          }}
          className="space-y-5"
        >
          <Field label="What is it" id="slot-type">
            <div className="flex gap-2">
              {(['BAND', 'ACTIVITY'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setEventType(type)}
                  aria-pressed={eventType === type}
                  className={`font-display flex-1 rounded-none border px-4 py-3 text-[0.64rem] tracking-[0.2em] uppercase transition-colors ${
                    eventType === type
                      ? 'border-moss-400/70 bg-moss-500/15 text-moss-300'
                      : 'border-canopy-700/70 text-vellum-400/70 hover:border-moss-600 hover:text-moss-300'
                  }`}
                >
                  {type === 'BAND' ? 'An act' : 'Something to do'}
                </button>
              ))}
            </div>
          </Field>

          {eventType === 'BAND' ? (
            <Field label="Which act" id="slot-band">
              <select
                id="slot-band"
                required
                value={bandId}
                onChange={(event) => setBandId(event.target.value)}
                className="border-canopy-700/70 bg-canopy-950/60 text-vellum-200 focus-visible:border-moss-500 font-display h-11 w-full rounded-none border px-3 text-[0.68rem] tracking-[0.18em] uppercase"
              >
                <option value="">
                  {loading ? 'Looking…' : 'Choose an act'}
                </option>
                {(options?.bands ?? []).map((band) => (
                  <option key={band.id} value={band.id}>
                    {band.name} — {band.genre}
                  </option>
                ))}
              </select>
            </Field>
          ) : (
            <Field label="Which activity" id="slot-activity">
              <select
                id="slot-activity"
                required
                value={activityId}
                onChange={(event) => setActivityId(event.target.value)}
                className="border-canopy-700/70 bg-canopy-950/60 text-vellum-200 focus-visible:border-moss-500 font-display h-11 w-full rounded-none border px-3 text-[0.68rem] tracking-[0.18em] uppercase"
              >
                <option value="">
                  {loading ? 'Looking…' : 'Choose an activity'}
                </option>
                {(options?.activities ?? []).map((activity) => (
                  <option key={activity.id} value={activity.id}>
                    {activity.title}
                    {activity.category ? ` — ${activity.category}` : ''}
                  </option>
                ))}
              </select>
            </Field>
          )}

          <Field label="Where" id="slot-location">
            <select
              id="slot-location"
              value={location}
              onChange={(event) =>
                setLocation(event.target.value as LocationType)
              }
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-200 focus-visible:border-moss-500 font-display h-11 w-full rounded-none border px-3 text-[0.68rem] tracking-[0.18em] uppercase"
            >
              {(Object.keys(LOCATION_NAMES) as LocationType[]).map((name) => (
                <option key={name} value={name}>
                  {LOCATION_NAMES[name]}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Day" id="slot-date">
              <select
                id="slot-date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="border-canopy-700/70 bg-canopy-950/60 text-vellum-200 focus-visible:border-moss-500 font-display h-11 w-full rounded-none border px-3 text-[0.68rem] tracking-[0.18em] uppercase"
              >
                {days.map((day) => (
                  <option key={day.iso} value={day.iso}>
                    {day.day} {day.date}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="From" id="slot-start">
              <Input
                id="slot-start"
                type="time"
                required
                value={startTime}
                onChange={(event) => setStartTime(event.target.value)}
                className={fieldClass}
              />
            </Field>

            <Field label="Until" id="slot-end">
              <Input
                id="slot-end"
                type="time"
                required
                value={endTime}
                onChange={(event) => setEndTime(event.target.value)}
                className={fieldClass}
              />
            </Field>
          </div>

          <SubmitButton busy={busy}>Set it down</SubmitButton>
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

function formatSlot(iso: string) {
  return new Date(iso).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })
}

/**
 * The start and end of a set. A set that ends earlier than it starts has
 * run past midnight, so it finishes the next morning.
 */
function slotTimes(date: string, startTime: string, endTime: string) {
  const start = new Date(`${date}T${startTime}:00.000Z`)
  let end = new Date(`${date}T${endTime}:00.000Z`)

  if (end.getTime() <= start.getTime()) {
    end = new Date(end.getTime() + 24 * 60 * 60 * 1000)
  }

  return {
    startTime: start.toISOString(),
    endTime: end.toISOString(),
  }
}
