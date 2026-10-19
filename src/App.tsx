import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Canopy } from '@/components/layout/canopy'
import { FireflyField } from '@/components/layout/firefly-field'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { SiteHeader } from '@/components/layout/site-header'
import { TreeLine } from '@/components/layout/tree-line'
import {
  site,
  festivalDays,
  festivalTagline,
  festivalYearRoman,
} from '@/config/site'
import { useBands } from '@/hooks/use-bands.ts'

export default function App() {
  const { bands, total, loading, error } = useBands()

  return (
    <div className="bg-canopy-950 text-vellum-200 min-h-svh">
      <SiteHeader />

      <main id="top">
        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="relative isolate overflow-hidden px-6 pt-28 pb-40 sm:pt-36 sm:pb-48">
          <FireflyField />
          <Canopy className="text-canopy-700/60 pointer-events-none absolute inset-x-0 top-0 h-24" />
          <div className="bg-bark-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-overlay" />
          <TreeLine className="text-forest-deep pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full" />
          <div className="from-canopy-950 pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t to-transparent" />

          <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
            <Badge className="border-moss-600/60 bg-canopy-900/70 font-display text-gold-400 rounded-none border px-4 py-1.5 text-[0.62rem] tracking-[0.34em] uppercase">
              {site.location.city} · {festivalYearRoman}
            </Badge>

            <h1 className="text-gilded font-display mt-8 text-4xl leading-[1.05] font-semibold tracking-[0.08em] uppercase sm:text-6xl sm:tracking-[0.12em] lg:text-7xl">
              Metrausch
              <span className="text-vellum-300/80 mt-2 block text-xl tracking-[0.34em] sm:text-3xl sm:tracking-[0.42em]">
                Festival
              </span>
            </h1>

            <OrnamentRule className="text-gold-600/80 mt-10 h-4 w-72" />

            <p className="text-vellum-300/80 mt-8 max-w-xl text-lg leading-relaxed italic">
              {festivalTagline} Techno beneath the open sky, and the old stones
              have not seen a crowd like this in centuries.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button
                size="lg"
                className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 hover:from-gold-200 hover:to-gold-600 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.26em] uppercase shadow-[0_0_24px_rgba(212,175,55,0.3)] transition-all hover:shadow-[0_0_34px_rgba(212,175,55,0.5)]"
              >
                Claim thy ticket
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-moss-600/70 bg-canopy-900/50 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.7rem] tracking-[0.26em] uppercase"
              >
                Read the grimoire
              </Button>
            </div>

            <ul className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {festivalDays.map((entry) => (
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
                    className="border-canopy-700/70 bg-canopy-900/50 rounded-none"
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
                    className="group border-canopy-700/70 bg-canopy-900/50 hover:border-moss-500/70 relative overflow-hidden rounded-none transition-colors duration-300"
                  >
                    <span className="via-moss-400/70 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <CardHeader>
                      <div className="flex items-start justify-between gap-3">
                        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
                          {band.name}
                        </CardTitle>
                        <Badge
                          variant="outline"
                          className="border-moss-500/50 bg-canopy-900/70 font-display text-fern-200 rounded-none px-2.5 py-0.5 text-[0.58rem] tracking-[0.2em] uppercase"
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

      <footer className="border-canopy-800 relative overflow-hidden border-t px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
          <OrnamentRule className="text-moss-600/60 h-4 w-56" />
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
        <div className="border-canopy-700/80 bg-canopy-900/30 mx-auto mt-12 h-40 max-w-md rounded-none border border-dashed" />
      </div>
    </section>
  )
}
