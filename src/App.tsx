import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { EmberField } from '@/components/layout/ember-field'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { SiteHeader } from '@/components/layout/site-header'
import { site } from '@/config/site'
import { useBands } from '@/hooks/use-bands.ts'

const dates = [
  { day: 'Thursday', date: '23 July' },
  { day: 'Friday', date: '24 July' },
  { day: 'Saturday', date: '25 July' },
]

export default function App() {
  const { bands, total, loading, error } = useBands()

  return (
    <div className="bg-ink-950 text-vellum-200 min-h-svh">
      <SiteHeader />

      <main id="top">
        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="relative isolate overflow-hidden px-6 py-24 sm:py-32">
          <EmberField />
          <div className="bg-vellum-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-overlay" />

          <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
            <Badge className="border-gold-700/50 bg-ink-900/70 font-display text-gold-400 rounded-none border px-4 py-1.5 text-[0.62rem] tracking-[0.34em] uppercase">
              {site.location.city} · MMXXVI
            </Badge>

            <h1 className="text-gilded font-display mt-8 text-4xl leading-[1.05] font-semibold tracking-[0.08em] uppercase sm:text-6xl sm:tracking-[0.12em] lg:text-7xl">
              Metrausch
              <span className="text-vellum-300/80 mt-2 block text-xl tracking-[0.34em] sm:text-3xl sm:tracking-[0.42em]">
                Festival
              </span>
            </h1>

            <OrnamentRule className="text-gold-600/80 mt-10 h-4 w-72" />

            <p className="text-vellum-300/80 mt-8 max-w-xl text-lg leading-relaxed italic">
              {site.tagline} Techno beneath the open sky, and the old stones
              have not seen a crowd like this in centuries.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button
                size="lg"
                className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-ink-950 hover:from-gold-200 hover:to-gold-600 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.26em] uppercase shadow-[0_0_24px_rgba(212,175,55,0.3)] transition-all hover:shadow-[0_0_34px_rgba(212,175,55,0.5)]"
              >
                Claim thy ticket
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-ink-600 bg-ink-900/50 font-display text-vellum-200 hover:border-gold-600 hover:bg-ink-800 hover:text-gold-200 rounded-none text-[0.7rem] tracking-[0.26em] uppercase"
              >
                Read the grimoire
              </Button>
            </div>

            <ul className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {dates.map((entry) => (
                <li
                  key={entry.day}
                  className="font-display flex items-baseline gap-2 text-xs tracking-[0.24em] uppercase"
                >
                  <span className="text-gold-400">{entry.day}</span>
                  <span className="text-vellum-400/70">{entry.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Lineup ─────────────────────────────────────────────── */}
        <section id="lineup" className="scroll-mt-24 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="The Order of Acts"
              title="Lineup"
              note={
                loading
                  ? 'Consulting the rolls…'
                  : error
                    ? error
                    : `${total} acts are called to the stage`
              }
            />

            {loading && (
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                  <Card
                    key={index}
                    className="border-ink-700/70 bg-ink-900/50 rounded-none"
                  >
                    <CardHeader>
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-20" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-16 w-full" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!loading && !error && (
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {bands.map((band) => (
                  <Card
                    key={band.id}
                    className="group border-ink-700/70 bg-ink-900/50 hover:border-gold-700/70 relative overflow-hidden rounded-none transition-colors duration-300"
                  >
                    <span className="via-gold-500/60 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <CardHeader>
                      <div className="flex items-start justify-between gap-3">
                        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
                          {band.name}
                        </CardTitle>
                        <Badge
                          variant="outline"
                          className="border-gold-700/50 font-display text-gold-400/90 rounded-none px-2.5 py-0.5 text-[0.58rem] tracking-[0.2em] uppercase"
                        >
                          {band.genre}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-vellum-300/70 text-sm leading-relaxed">
                        {band.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── Placeholder sections for the nav anchors ───────────── */}
        <Placeholder
          id="timetable"
          eyebrow="The Hourly Reckoning"
          title="Timetable"
        />
        <Placeholder id="stages" eyebrow="The Four Quarters" title="Stages" />
        <Placeholder id="merch" eyebrow="The Merchant's Stall" title="Merch" />
        <Placeholder
          id="grimoire"
          eyebrow="Laws & Lesser Curiosities"
          title="Grimoire"
        />
      </main>

      <footer className="border-ink-800 border-t px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
          <OrnamentRule className="text-gold-700/60 h-3 w-56" />
          <p className="font-display text-vellum-400/60 text-xs tracking-[0.34em] uppercase">
            {site.name} · {site.location.city}
          </p>
        </div>
      </footer>
    </div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string
  title: string
  note: string
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
        {eyebrow}
      </span>
      <h2 className="font-display text-vellum-100 mt-3 text-4xl tracking-[0.16em] uppercase sm:text-5xl">
        {title}
      </h2>
      <OrnamentRule className="text-gold-600/70 mt-6 h-3.5 w-64" />
      <p className="text-vellum-400/70 mt-5 text-sm italic">{note}</p>
    </div>
  )
}

function Placeholder({
  id,
  eyebrow,
  title,
}: {
  id: string
  eyebrow: string
  title: string
}) {
  return (
    <section id={id} className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          note="This chapter is still being written."
        />
        <div className="border-ink-700/80 bg-ink-900/30 mx-auto mt-12 h-40 max-w-md rounded-none border border-dashed" />
      </div>
    </section>
  )
}
