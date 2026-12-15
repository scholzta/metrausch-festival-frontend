import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Canopy } from '@/components/layout/canopy'
import { FireflyField } from '@/components/layout/firefly-field'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { TreeLine } from '@/components/layout/tree-line'
import { OfferingsSection } from '@/components/offerings/offerings-section'
import { useTranslation } from 'react-i18next'

import { useBands } from '@/hooks/use-bands.ts'
import { useContentLanguage } from '@/hooks/use-language.ts'
import { localisedText } from '@/lib/localised.ts'
import { useFestivalDays } from '@/hooks/use-festival-days.ts'
import { resolveImageUrl } from '@/lib/api.ts'
import { festivalYearRoman } from '@/config/site'
import { site } from '@/config/site'
import { Link } from 'react-router'

export default function HomePage() {
  const { t } = useTranslation()
  const { bands, total, loading } = useBands(6)
  const festivalDays = useFestivalDays()
  const language = useContentLanguage()

  console.log(festivalDays)

  return (
    <>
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

          <OrnamentRule className="text-moss-600/80 mt-10 h-4 w-72" />

          <p className="text-vellum-300/80 mt-8 max-w-xl text-lg leading-relaxed italic">
            {t('home.heroText', {count: festivalDays.length })}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 hover:from-gold-200 hover:to-gold-600 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.26em] uppercase shadow-[0_0_24px_rgba(212,175,55,0.3)] transition-all hover:shadow-[0_0_34px_rgba(212,175,55,0.5)]"
            >
              
              <Link to="/tickets">{t('nav.tickets')}</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-moss-600/70 bg-canopy-900/50 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.7rem] tracking-[0.26em] uppercase"
            >
              <Link to="/lineup">{t('home.seeLineup')}</Link>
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

      {/* ── A few of the acts ──────────────────────────────────── */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center">
            <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
              {t('home.orderOfActs')}
            </span>
            <h2 className="font-display text-vellum-100 mt-3 text-4xl tracking-[0.16em] uppercase sm:text-5xl">
              {t('home.announced')}
            </h2>
            <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-64" />
            <p className="text-vellum-400/70 mt-5 text-sm italic">
              {loading
                ? t('home.consultingRolls')
                : t('home.actsCalled', { count: total })}
            </p>
          </div>

          {loading && (
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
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

          {!loading && (
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {bands.map((band) => (
                <Card
                  key={band.id}
                  className="group border-canopy-700/70 bg-canopy-900/50 hover:border-moss-500/70 relative overflow-hidden rounded-none transition-colors duration-300"
                >
                  <span className="via-moss-400/70 absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {band.imageUrl && (
                    <div className="bg-canopy-950/60 aspect-[16/9] overflow-hidden">
                      <img
                        src={resolveImageUrl(band.imageUrl) ?? undefined}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover opacity-85 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />
                    </div>
                  )}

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
                      {localisedText(
                        band.description,
                        band.translations,
                        language,
                        'description',
                      )}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-12 flex justify-center">
            <Button
              variant="outline"
              asChild
              className="border-moss-600/70 bg-canopy-900/50 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.7rem] tracking-[0.26em] uppercase"
            >
              <Link to="/lineup">{t('home.allActs', { count: total })}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Beyond the stage ────────────────────────────────────── */}
      <OfferingsSection />
    </>
  )
}
