import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import { setTicketFlags, type TicketOrder } from '@/lib/tickets.ts'
import { localeFor } from '@/lib/locale.ts'

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function TicketOrdersSection() {
  const { t, i18n } = useTranslation()
  const orders = useApi<{ data: TicketOrder[] }>('/staff/ticket-orders')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)

  const items = orders.data?.data ?? []

  async function onFlag(
    ticketId: string,
    flags: { isPaid?: boolean; isUsed?: boolean },
  ) {
    setError(null)
    setBusy(ticketId)

    try {
      await setTicketFlags(ticketId, flags)
      orders.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : t('dashboard.ticketOrders.error'),
      )
    } finally {
      setBusy(null)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow={t('dashboard.ticketOrders.eyebrow')}
        title={t('dashboard.ticketOrders.title')}
        note={t('dashboard.ticketOrders.note')}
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
          {t('dashboard.ticketOrders.empty')}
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
              {order.tickets.map((ticket) => (
                <li
                  key={ticket.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-vellum-200 text-sm">
                      {ticket.guestName ??
                        t('dashboard.ticketOrders.nobodyNamed')}{' '}
                      <span className="text-vellum-400/50 text-xs">
                        {ticket.kind.name} · {ticket.code}
                        {ticket.guestBirthdate &&
                          ` · ${t('dashboard.ticketOrders.born', {
                            date: ticket.guestBirthdate,
                          })}`}
                      </span>
                    </p>
                    {ticket.underAge && (
                      <Badge
                        variant="outline"
                        className="border-oxblood-500/50 text-oxblood-300 font-display mt-1 rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
                      >
                        {t('dashboard.ticketOrders.underAge')}
                      </Badge>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-5">
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={ticket.isPaid}
                        disabled={busy === ticket.id}
                        onChange={(event) =>
                          onFlag(ticket.id, { isPaid: event.target.checked })
                        }
                        className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
                      />
                      <span className="font-display text-vellum-400/80 text-[0.6rem] tracking-[0.2em] uppercase">
                        {t('dashboard.ticketOrders.paid')}
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={ticket.isUsed}
                        disabled={busy === ticket.id}
                        onChange={(event) =>
                          onFlag(ticket.id, { isUsed: event.target.checked })
                        }
                        className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
                      />
                      <span className="font-display text-vellum-400/80 text-[0.6rem] tracking-[0.2em] uppercase">
                        {t('dashboard.ticketOrders.arrived')}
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
