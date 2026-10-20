import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import { LOCATION_NAMES, type LocationType } from '@/lib/programme.ts'
import { createSlot, type ProgrammeOptions } from '@/lib/programme.ts'

interface Slot {
  id: string
  eventType: string
  location: LocationType
  startTime: string
  endTime: string
  band: { id: string; name: string } | null
  activity: { id: string; title: string } | null
}

const fieldClass =
  'border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none'

const labelClass =
  'font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase'

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}

export function ScheduleSection() {
  const slots = useApi<{ data: Slot[] }>('/timetable?limit=200')
  const options = useApi<{ data: ProgrammeOptions }>('/staff/options')

  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const [eventType, setEventType] = useState<'BAND' | 'ACTIVITY'>('BAND')
  const [bandId, setBandId] = useState('')
  const [activityId, setActivityId] = useState('')
  const [location, setLocation] = useState<LocationType>('MAIN_STAGE')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('20:00')
  const [endTime, setEndTime] = useState('21:30')

  const items = slots.data?.data ?? []

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      await createSlot({
        eventType,
        location,
        startTime: `${date}T${startTime}:00.000Z`,
        endTime: `${date}T${endTime}:00.000Z`,
        ...(eventType === 'BAND' ? { bandId } : { activityId }),
      })

      setNotice('It is on the timetable.')
      slots.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That did not take hold.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="The Timetable"
        title="Schedule"
        note="What is on, and when, and in which of the four places."
      />

      {notice && (
        <p
          role="status"
          className="border-moss-600/50 bg-moss-600/10 text-moss-300 mt-8 border px-4 py-3 text-sm"
        >
          {notice}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 mt-8 border px-4 py-3 text-sm"
        >
          {error}
        </p>
      )}

      <Card className="border-canopy-700/70 bg-canopy-900/50 mt-8 rounded-none">
        <CardContent className="pt-6">
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label className={labelClass}>What is it</Label>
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
                        : 'border-canopy-700/70 text-vellum-400/75 hover:border-moss-600 hover:text-moss-300'
                    }`}
                  >
                    {type === 'BAND' ? 'An act' : 'Something to do'}
                  </button>
                ))}
              </div>
            </div>

            {eventType === 'BAND' ? (
              <div className="space-y-2">
                <Label htmlFor="slot-band" className={labelClass}>
                  Which act
                </Label>
                <select
                  id="slot-band"
                  required
                  value={bandId}
                  onChange={(event) => setBandId(event.target.value)}
                  className="border-canopy-700/70 bg-canopy-950/60 text-vellum-200 focus-visible:border-moss-500 font-display h-11 w-full rounded-none border px-3 text-[0.68rem] tracking-[0.18em] uppercase"
                >
                  <option value="">
                    {options.loading ? 'Looking…' : 'Choose an act'}
                  </option>
                  {(options.data?.data.bands ?? []).map((band) => (
                    <option key={band.id} value={band.id}>
                      {band.name} — {band.genre}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="slot-activity" className={labelClass}>
                  Which activity
                </Label>
                <select
                  id="slot-activity"
                  required
                  value={activityId}
                  onChange={(event) => setActivityId(event.target.value)}
                  className="border-canopy-700/70 bg-canopy-950/60 text-vellum-200 focus-visible:border-moss-500 font-display h-11 w-full rounded-none border px-3 text-[0.68rem] tracking-[0.18em] uppercase"
                >
                  <option value="">
                    {options.loading ? 'Looking…' : 'Choose an activity'}
                  </option>
                  {(options.data?.data.activities ?? []).map((activity) => (
                    <option key={activity.id} value={activity.id}>
                      {activity.title}
                      {activity.category ? ` — ${activity.category}` : ''}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="slot-location" className={labelClass}>
                Where
              </Label>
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
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="slot-date" className={labelClass}>
                  Day
                </Label>
                <Input
                  id="slot-date"
                  type="date"
                  required
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className={fieldClass}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slot-start" className={labelClass}>
                  From
                </Label>
                <Input
                  id="slot-start"
                  type="time"
                  required
                  value={startTime}
                  onChange={(event) => setStartTime(event.target.value)}
                  className={fieldClass}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slot-end" className={labelClass}>
                  Until
                </Label>
                <Input
                  id="slot-end"
                  type="time"
                  required
                  value={endTime}
                  onChange={(event) => setEndTime(event.target.value)}
                  className={fieldClass}
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={busy}
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
              size="lg"
            >
              {busy ? 'Writing…' : 'Set it down'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="mt-10">
        <h2 className="font-display text-vellum-100 text-xl tracking-[0.14em] uppercase">
          The timetable
        </h2>

        {slots.loading && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            Reading the book…
          </p>
        )}

        {!slots.loading && items.length === 0 && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            Nothing is on the timetable yet.
          </p>
        )}

        <ul className="mt-4 space-y-2">
          {items.map((slot) => (
            <li
              key={slot.id}
              className="border-canopy-700/70 bg-canopy-900/50 flex flex-wrap items-center justify-between gap-3 rounded-none border p-3"
            >
              <div className="min-w-0">
                <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                  {slot.band?.name ?? slot.activity?.title}
                </p>
                <p className="text-vellum-400/60 mt-0.5 text-xs">
                  {formatDate(slot.startTime)} · {formatTime(slot.startTime)}–
                  {formatTime(slot.endTime)} · {LOCATION_NAMES[slot.location]}
                </p>
              </div>

              <span className="text-vellum-400/50 font-display shrink-0 text-[0.58rem] tracking-[0.2em] uppercase">
                {slot.eventType === 'BAND' ? 'An act' : 'Something to do'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
