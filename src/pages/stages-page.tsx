import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'

interface FestivalLocation {
  location: string
  name: string
  description: string
  capacity: number | null
  slotCount: number
}

export default function StagesPage() {
  const { data, loading, error } = useApi<{ data: FestivalLocation[] }>(
    '/locations',
  )

  const locations = data?.data ?? []

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <PageHeader
          eyebrow="The Four Quarters"
          title="Stages"
          note={
            loading
              ? 'Walking the paths…'
              : error
                ? error
                : `${locations.length} places where the sound comes from`
          }
        />

        {loading && (
          <div className="mt-12 space-y-4">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-28 w-full" />
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="mt-12 space-y-4">
            {locations.map((place) => (
              <Card
                key={place.location}
                className="group border-canopy-700/70 bg-canopy-900/50 hover:border-moss-500/70 relative overflow-hidden rounded-none transition-colors duration-300"
              >
                <span className="via-moss-400/70 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <CardHeader>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <CardTitle className="font-display text-vellum-100 text-xl tracking-[0.14em] uppercase">
                      {place.name}
                    </CardTitle>
                    <span className="text-moss-300 font-display text-[0.66rem] tracking-[0.2em] uppercase">
                      {place.slotCount}{' '}
                      {place.slotCount === 1 ? 'entry' : 'entries'}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-vellum-300/70 text-sm leading-relaxed">
                    {place.description}
                  </p>
                  {place.capacity !== null && (
                    <p className="text-vellum-400/50 font-display text-[0.62rem] tracking-[0.24em] uppercase">
                      Holds {place.capacity.toLocaleString('en-GB')}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
