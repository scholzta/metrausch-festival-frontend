import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import { setMerchItemFlags, type MerchOrder } from '@/lib/tickets.ts'
import { localeFor } from '@/lib/locale.ts'

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** The key of the word for each state of a pickup, in the translation files. */
const PICKUP_KEYS: Record<MerchOrder['items'][number]['pickupStatus'], string> =
  {
    PENDING: 'dashboard.merchOrders.pickupPending',
    COLLECTED: 'dashboard.merchOrders.pickupCollected',
    CANCELLED: 'dashboard.merchOrders.pickupCancelled',
  }

export function MerchOrdersSection() {
  const { t, i18n } = useTranslation()
  const orders = useApi<{ data: MerchOrder[] }>('/staff/merch-orders')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)

  const items = orders.data?.data ?? []

  async function onFlag(
    itemId: string,
    flags: {
      isPaid?: boolean
      pickupStatus?: 'PENDING' | 'COLLECTED' | 'CANCELLED'
    },
  ) {
    setError(null)
    setBusy(itemId)

    try {
      await setMerchItemFlags(itemId, flags)
      orders.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : t('dashboard.merchOrders.error'),
      )
    } finally {
      setBusy(null)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow={t('dashboard.merchOrders.eyebrow')}
        title={t('dashboard.merchOrders.title')}
        note={t('dashboard.merchOrders.note')}
      />

      {error && (
        <p
          role="alert"
          className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 mt-8 border px-4 py-3 text-sm"
        >
          {error}
        </p>
      )}

      {orders.loading && (
        <div className="mt-8 space-y-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="border-canopy-700/70 bg-canopy-900/50 h-32 rounded-none border"
            />
          ))}
        </div>
      )}

      {!orders.loading && items.length === 0 && (
        <p className="text-vellum-400/60 mt-8 text-sm italic">
          {t('dashboard.merchOrders.empty')}
        </p>
      )}

      <ul className="mt-8 space-y-4">
        {items.map((order) => (
          <li
            key={order.id}
            className="border-canopy-700/70 bg-canopy-900/50 rounded-none border"
          >
            <div className="border-canopy-800/80 flex flex-wrap items-baseline justify-between gap-3 border-b px-4 py-3">
              <div>
                <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                  {order.buyer.fullName}
                </p>
                <p className="text-vellum-400/60 mt-0.5 text-xs">
                  {order.buyer.email} ·{' '}
                  {formatDate(order.createdAt, localeFor(i18n.language))}
                </p>
              </div>
              <p className="text-gold-300 font-display text-sm">
                {(order.totalCents / 100).toLocaleString(
                  localeFor(i18n.language),
                  {
                    style: 'currency',
                    currency: 'EUR',
                  },
                )}
              </p>
            </div>

            <ul className="divide-canopy-800/70 divide-y">
              {order.items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-vellum-200 text-sm">
                      {item.quantity} × {item.merch.name}
                      {(item.selectedSize || item.selectedColor) && (
                        <span className="text-vellum-400/50 text-xs">
                          {' '}
                          (
                          {[item.selectedSize, item.selectedColor]
                            .filter(Boolean)
                            .join(', ')}
                          )
                        </span>
                      )}
                    </p>
                    <Badge
                      variant="outline"
                      className={`font-display mt-1 rounded-none text-[0.54rem] tracking-[0.2em] uppercase ${
                        item.pickupStatus === 'COLLECTED'
                          ? 'border-moss-600/50 text-moss-300'
                          : item.pickupStatus === 'CANCELLED'
                            ? 'border-oxblood-500/50 text-oxblood-300'
                            : 'border-gold-700/50 text-gold-300'
                      }`}
                    >
                      {t(PICKUP_KEYS[item.pickupStatus])}
                    </Badge>
                  </div>

                  <div className="flex shrink-0 items-center gap-5">
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={item.isPaid}
                        disabled={busy === item.id}
                        onChange={(event) =>
                          onFlag(item.id, { isPaid: event.target.checked })
                        }
                        className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
                      />
                      <span className="font-display text-vellum-400/80 text-[0.6rem] tracking-[0.2em] uppercase">
                        {t('dashboard.merchOrders.paid')}
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={item.pickupStatus === 'COLLECTED'}
                        disabled={busy === item.id}
                        onChange={(event) =>
                          onFlag(item.id, {
                            pickupStatus: event.target.checked
                              ? 'COLLECTED'
                              : 'PENDING',
                          })
                        }
                        className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
                      />
                      <span className="font-display text-vellum-400/80 text-[0.6rem] tracking-[0.2em] uppercase">
                        {t('dashboard.merchOrders.givenOut')}
                      </span>
                    </label>
                  </div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  )
}
