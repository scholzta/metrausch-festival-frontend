import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import type { ListResponse } from '@/lib/api.ts'
import { LOCATION_KEYS } from '@/lib/programme.ts'
import { localeFor } from '@/lib/locale.ts'

interface TimetableSlot {
  id: string
  eventType: string
  location: string
  startTime: string
  endTime: string
  band: { id: string; name: string; genre: string } | null
  activity: { id: string; title: string; category: string | null } | null
}

function formatTime(iso: string, locale: string) {
  return new Date(iso).toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })
}

function dayOf(iso: string) {
  return iso.slice(0, 10)
}

function dayLabel(iso: string, locale: string) {
  const date = new Date(iso)
  return {
    day: date.toLocaleDateString(locale, {
      weekday: 'long',
      timeZone: 'UTC',
    }),
    date: date.toLocaleDateString(locale, {
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    }),
  }
}

export default function TimetablePage() {
  const { t, i18n } = useTranslation()
  const { data, loading, error } = useApi<ListResponse<TimetableSlot>>(
    '/timetable?limit=200',
  )
  const [location, setLocation] = useState<string | null>(null)

  const slots = useMemo(() => data?.data ?? [], [data])

  const locations = useMemo(
    () => [...new Set(slots.map((slot) => slot.location))],
    [slots],
  )

  const locationName = (name: string) => {
    const key = LOCATION_KEYS[name as keyof typeof LOCATION_KEYS]
    return key ? t(key) : name
  }

  const byDay = useMemo(() => {
    const visible = location
      ? slots.filter((slot) => slot.location === location)
      : slots

    const groups = new Map<string, TimetableSlot[]>()
    for (const slot of visible) {
      const day = dayOf(slot.startTime)
      const group = groups.get(day) ?? []
      group.push(slot)
      groups.set(day, group)
    }

    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [slots, location])

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <PageHeader
          eyebrow={t('timetable.eyebrow')}
          title={t('timetable.title')}
          note={
            loading
              ? t('timetable.readingTheHour')
              : error
                ? error
                : t('timetable.entriesAcrossDays', {
                    slots: slots.length,
                    days: byDay.length,
                  })
          }
        />

        {locations.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            <LocationChip
              label={t('timetable.everywhere')}
              active={location === null}
              onClick={() => setLocation(null)}
            />
            {locations.map((name) => (
              <LocationChip
                key={name}
                label={locationName(name)}
                active={location === name}
                onClick={() => setLocation(location === name ? null : name)}
              />
            ))}
          </div>
        )}

        {loading && (
          <div className="mt-12 space-y-4">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-24 w-full" />
            ))}
          </div>
        )}

        {!loading && !error && byDay.length === 0 && (
          <p className="text-vellum-400/60 mt-16 text-center text-sm italic">
            {t('timetable.empty')}
          </p>
        )}

        <div className="mt-12 space-y-14">
          {byDay.map(([day, daySlots]) => {
            const label = dayLabel(
              daySlots[0]?.startTime ?? day,
              localeFor(i18n.language),
            )

            return (
              <div key={day}>
                <div className="flex items-baseline gap-4">
                  <h2 className="font-display text-gold-300 text-xl tracking-[0.2em] uppercase">
                    {label.day}
                  </h2>
                  <span className="text-vellum-400/50 text-xs tracking-[0.2em] uppercase">
                    {label.date}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {daySlots.map((slot) => (
                    <Card
                      key={slot.id}
                      className="border-canopy-700/70 bg-canopy-900/50 rounded-none"
                    >
                      <CardHeader className="gap-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <CardTitle className="font-display text-vellum-100 text-base tracking-[0.14em] uppercase">
                            {slot.band?.name ?? slot.activity?.title}
                          </CardTitle>
                          <span className="text-moss-300 font-display text-[0.66rem] tracking-[0.2em] uppercase">
                            {locationName(slot.location)}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-vellum-400/70 text-sm">
                          {formatTime(slot.startTime, localeFor(i18n.language))}{' '}
                          – {formatTime(slot.endTime, localeFor(i18n.language))}
                          {slot.band?.genre && (
                            <span className="text-vellum-400/50">
                              {' '}
                              · {slot.band.genre}
                            </span>
                          )}
                          {slot.activity?.category && (
                            <span className="text-vellum-400/50">
                              {' '}
                              · {slot.activity.category}
                            </span>
                          )}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function LocationChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`font-display focus-visible:outline-moss-400 rounded-none border px-3.5 py-1.5 text-[0.62rem] tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        active
          ? 'border-moss-400/70 bg-moss-500/15 text-moss-300'
          : 'border-canopy-700/70 text-vellum-400/70 hover:border-moss-600 hover:text-moss-300'
      }`}
    >
      {label}
    </button>
  )
}
