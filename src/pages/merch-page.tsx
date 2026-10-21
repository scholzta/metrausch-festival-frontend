import { ShoppingBag } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { PageHeader } from '@/components/layout/page-header'
import { BasketPanel } from '@/components/shop/basket-panel'
import { ProductCard } from '@/components/shop/product-card'
import { useBasket } from '@/context/basket-context.tsx'
import { useApi } from '@/hooks/use-api.ts'
import { type MerchItem } from '@/lib/merch.ts'

export default function MerchPage() {
  const { t } = useTranslation()
  const { data, loading, error } = useApi<{ data: MerchItem[] }>('/merch')
  const { count, setOpen } = useBasket()

  const items = data?.data ?? []

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          eyebrow={t('merch.eyebrow')}
          title={t('merch.title')}
          note={t('merch.note')}
        />

        <div className="mt-8 flex justify-center">
          <Button
            onClick={() => setOpen(true)}
            className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 rounded-none border bg-gradient-to-b text-[0.68rem] font-semibold tracking-[0.24em] uppercase"
          >
            <ShoppingBag className="size-4" />
            {count === 0
              ? t('merch.basketEmpty')
              : t('merch.basketWithCount', { count })}
          </Button>
        </div>

        {loading && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-96 w-full" />
            ))}
          </div>
        )}

        {error && (
          <p className="text-oxblood-300 mt-12 text-center text-sm">{error}</p>
        )}

        {!loading && !error && items.length === 0 && (
          <p className="text-vellum-400/60 mt-12 text-center text-sm italic">
            {t('merch.empty')}
          </p>
        )}

        {!loading && !error && items.length > 0 && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}

        <p className="text-vellum-400/50 mt-10 text-center text-sm italic">
          {t('merch.collectionNote')}{' '}
          <Badge
            variant="outline"
            className="border-moss-600/50 ml-2 text-moss-300 font-display rounded-none text-[0.58rem] tracking-[0.2em] uppercase"
          >
            {t('merch.payOnCollection')}
          </Badge>
        </p>
      </div>

      <BasketPanel />
    </section>
  )
}
