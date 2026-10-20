import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { PageHeader } from '@/components/layout/page-header'
import { useBands } from '@/hooks/use-bands.ts'
import { useContentLanguage } from '@/hooks/use-language.ts'
import { localisedText } from '@/lib/localised.ts'
import { resolveImageUrl, type Band } from '@/lib/api.ts'

export default function LineupPage() {
  const { t } = useTranslation()
  const { bands, total, loading, error } = useBands()
  const language = useContentLanguage()
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState<string | null>(null)

  const genres = useMemo(
    () => [...new Set(bands.map((band) => band.genre))].sort(),
    [bands],
  )

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()

    return bands.filter((band) => {
      if (genre && band.genre !== genre) return false
      if (!term) return true
      return searchable(band).includes(term)
    })
  }, [bands, search, genre])

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          eyebrow={t('lineup.orderOfActs')}
          title={t('lineup.title')}
          note={
            loading
              ? t('lineup.consultingRolls')
              : error
                ? error
                : t('lineup.actsCalled', { count: total })
          }
        />

        {/* ── Search and filters ─────────────────────────────────── */}
        <div className="mt-12 flex flex-col items-center gap-5">
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t('lineup.searchPlaceholder')}
            aria-label={t('lineup.searchLabel')}
            className="border-canopy-700/70 bg-canopy-900/60 text-vellum-100 placeholder:text-vellum-400/50 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 w-full max-w-sm rounded-none"
          />

          {genres.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <FilterChip
                label={t('lineup.allGenres')}
                active={genre === null}
                onClick={() => setGenre(null)}
              />
              {genres.map((name) => (
                <FilterChip
                  key={name}
                  label={name}
                  active={genre === name}
                  onClick={() => setGenre(genre === name ? null : name)}
                />
              ))}
            </div>
          )}
        </div>

        {/* ── The acts ───────────────────────────────────────────── */}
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

        {!loading && !error && visible.length === 0 && (
          <p className="text-vellum-400/60 mt-16 text-center text-sm italic">
            {t('lineup.noActs')}
          </p>
        )}

        {!loading && !error && visible.length > 0 && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((band) => (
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
                <CardContent className="space-y-3">
                  <p className="text-vellum-300/70 text-sm leading-relaxed">
                    {localisedText(
                      band.description,
                      band.translations,
                      language,
                      'description',
                    )}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1">
                    {band.spotifyUrl && (
                      <ExternalLink href={band.spotifyUrl}>
                        {t('lineup.spotify')}
                      </ExternalLink>
                    )}
                    {band.bandcampUrl && (
                      <ExternalLink href={band.bandcampUrl}>
                        {t('lineup.bandcamp')}
                      </ExternalLink>
                    )}
                    {band.websiteUrl && (
                      <ExternalLink href={band.websiteUrl}>
                        {t('lineup.website')}
                      </ExternalLink>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/**
 * Everything about a band that a search may look for, in every language
 * it has been written in.
 */
function searchable(band: Band): string {
  const parts = [band.name, band.genre, band.description ?? '']

  for (const entry of Object.values(band.translations ?? {})) {
    for (const text of Object.values(entry ?? {})) {
      if (typeof text === 'string') parts.push(text)
    }
  }

  return parts.join(' \n ').toLowerCase()
}

function FilterChip({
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

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-moss-400 font-display hover:text-gold-300 text-[0.6rem] tracking-[0.22em] uppercase underline-offset-4 transition-colors hover:underline"
    >
      {children}
    </a>
  )
}
