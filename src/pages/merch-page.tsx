import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'

interface MerchItem {
  id: string
  name: string
  description: string | null
  priceCents: number
  imageUrl: string | null
  availableSizes: string[]
  isActive: boolean
}

function formatPrice(cents: number) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
  }).format(cents / 100)
}

export default function MerchPage() {
  const { data, loading, error } = useApi<{ data: MerchItem[] }>('/merch')

  const items = data?.data ?? []

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          eyebrow="The Merchant's Stall"
          title="Merch"
          note={
            loading
              ? 'Unlocking the chest…'
              : error
                ? error
                : `${items.length} wares for the road home`
          }
        />

        {loading && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-44 w-full" />
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Card
                key={item.id}
                className="group border-canopy-700/70 bg-canopy-900/50 hover:border-moss-500/70 relative overflow-hidden rounded-none transition-colors duration-300"
              >
                <span className="via-moss-400/70 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <CardHeader>
                  <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
                    {item.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {item.description && (
                    <p className="text-vellum-300/70 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  )}
                  {item.availableSizes.length > 0 && (
                    <p className="text-vellum-400/50 font-display text-[0.6rem] tracking-[0.2em] uppercase">
                      {item.availableSizes.join(' · ')}
                    </p>
                  )}
                  <p className="text-gold-300 font-display text-lg tracking-[0.1em]">
                    {formatPrice(item.priceCents)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
