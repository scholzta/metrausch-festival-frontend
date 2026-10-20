import { useMemo, useState } from 'react'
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
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import {
  createSlot,
  LOCATION_NAMES,
  type LocationType,
  type ProgrammeOptions,
} from '@/lib/programme.ts'
import { festivalDays } from '@/config/site.ts'

const fieldClass =
  'border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none'

const labelClass =
  'font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase'

const selectClass =
  'border-canopy-700/70 bg-canopy-950/60 text-vellum-200 focus-visible:border-moss-500 h-11 w-full rounded-none border px-3 font-display text-[0.68rem] tracking-[0.18em] uppercase'

export default function SchedulePage() {
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const options = useApi<{ data: ProgrammeOptions }>('/staff/options')

  const [eventType, setEventType] = useState<'BAND' | 'ACTIVITY'>('BAND')
  const [bandId, setBandId] = useState('')
  const [activityId, setActivityId] = useState('')
  const [location, setLocation] = useState<LocationType>('MAIN_STAGE')
  const [date, setDate] = useState(festivalDays[0]?.iso ?? '')
  const [startTime, setStartTime] = useState('20:00')
  const [endTime, setEndTime] = useState('21:30')

  const times = useMemo(
    () => slotTimes(date, startTime, endTime),
    [date, startTime, endTime],
  )

  const runsPastMidnight =
    new Date(times.endTime).getTime() >
    new Date(times.startTime).getTime() + 23 * 60 * 60 * 1000

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const slot = await createSlot({
        eventType,
        location,
        startTime: times.startTime,
        endTime: times.endTime,
        ...(eventType === 'BAND' ? { bandId } : { activityId }),
      })

      const what = slot.band?.name ?? slot.activity?.title
      setNotice(
        `${what} is set for ${formatTime(slot.startTime)} to ${formatTime(slot.endTime)} at ${LOCATION_NAMES[slot.location]}.`,
      )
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
          title="A time and a place"
          note="Put something on one of the four stages."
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

        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-10 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
              Schedule something
            </CardTitle>
            <CardDescription className="text-vellum-400/70">
              Nothing can be in two places at once, so a clash is refused.
            </CardDescription>
          </CardHeader>
          <CardContent>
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
                          : 'border-canopy-700/70 text-vellum-400/70 hover:border-moss-600 hover:text-moss-300'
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
                    className={selectClass}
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
                    className={selectClass}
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
                  className={selectClass}
                >
                  {(Object.keys(LOCATION_NAMES) as LocationType[]).map(
                    (name) => (
                      <option key={name} value={name}>
                        {LOCATION_NAMES[name]}
                      </option>
                    ),
                  )}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="slot-date" className={labelClass}>
                    Day
                  </Label>
                  <select
                    id="slot-date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className={selectClass}
                  >
                    {festivalDays.map((day) => (
                      <option key={day.iso} value={day.iso}>
                        {day.day} {day.date}
                      </option>
                    ))}
                  </select>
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

              {runsPastMidnight && (
                <p className="text-moss-300 text-sm italic">
                  That runs past midnight, so it finishes the next morning.
                </p>
              )}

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

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            variant="outline"
            className="border-moss-600/70 bg-canopy-900/50 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
          >
            <Link to="/moderation/programme">Add an act or an activity</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.62rem] tracking-[0.24em] uppercase"
          >
            <Link to="/timetable">See the timetable</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function formatTime(iso: string) {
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
