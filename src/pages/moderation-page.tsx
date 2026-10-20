import { Link } from 'react-router'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { setPickupStatus, type Order } from '@/lib/merch.ts'

interface CheckIn {
  tickets: number
  checkedIn: number
  merchPending: number
  merchCollected: number
}

interface Arrival {
  id: string
  type: string
  checkedInAt: string | null
  user: { id: string; fullName: string; email: string }
}

export default function ModerationPage() {
  const stats = useApi<{ data: CheckIn }>('/staff/check-in')
  const arrivals = useApi<{ data: Arrival[] }>('/staff/arrivals')

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <PageHeader
          eyebrow="The Gate"
          title="Moderation"
          note="Who has come through, and what is still waiting to be collected."
        />

        {stats.data && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Tickets', value: stats.data.data.tickets },
              { label: 'Checked in', value: stats.data.data.checkedIn },
              { label: 'Merch waiting', value: stats.data.data.merchPending },
              {
                label: 'Merch collected',
                value: stats.data.data.merchCollected,
              },
            ].map((stat) => (
              <Card
                key={stat.label}
                className="border-canopy-700/70 bg-canopy-900/50 rounded-none"
              >
                <CardContent className="pt-5">
                  <p className="text-gold-300 font-display text-2xl">
                    {stat.value}
                  </p>
                  <p className="text-vellum-400/60 font-display mt-1 text-[0.6rem] tracking-[0.22em] uppercase">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-8 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
              Recent arrivals
            </CardTitle>
            <CardDescription className="text-vellum-400/70">
              The last twenty people through the gate.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {arrivals.loading && (
              <p className="text-vellum-400/60 py-6 text-center text-sm italic">
                Looking at the list…
              </p>
            )}

            {arrivals.error && (
              <p className="text-oxblood-300 py-6 text-center text-sm">
                {arrivals.error}
              </p>
            )}

            {arrivals.data && arrivals.data.data.length === 0 && (
              <p className="text-vellum-400/60 py-6 text-center text-sm italic">
                Nobody has come through yet.
              </p>
            )}

            <ul className="divide-canopy-700/60 divide-y">
              {(arrivals.data?.data ?? []).map((arrival) => (
                <li
                  key={arrival.id}
                  className="flex flex-wrap items-baseline justify-between gap-3 py-3"
                >
                  <div>
                    <p className="text-vellum-200 text-sm">
                      {arrival.user.fullName}
                    </p>
                    <p className="text-vellum-400/60 text-xs">
                      {arrival.user.email}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-moss-300 font-display text-[0.62rem] tracking-[0.2em] uppercase">
                      {arrival.type.replace(/_/g, ' ')}
                    </p>
                    {arrival.checkedInAt && (
                      <p className="text-vellum-400/50 text-xs">
                        {new Date(arrival.checkedInAt).toLocaleString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-6">
              <Button
                asChild
                className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 rounded-none border bg-gradient-to-b text-[0.68rem] font-semibold tracking-[0.24em] uppercase"
              >
                <Link to="/moderation/programme">Add to the bill</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                <Link to="/moderation/schedule">Set a time and a place</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                <Link to="/moderation/schedule">Set a time and a place</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                <Link to="/moderation/merch">The stall</Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.62rem] tracking-[0.24em] uppercase"
              >
                <Link to="/account">Back to your ledger</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ── Waiting to be collected ────────────────────────────── */}
        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-8 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
              Waiting to be collected
            </CardTitle>
            <CardDescription className="text-vellum-400/70">
              Hand over what has been paid for, and mark what has gone.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PickupDesk />
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function PickupDesk() {
  const orders = useApi<{ data: Order[] }>('/staff/orders')
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const lines = (orders.data?.data ?? []).flatMap((order) =>
    order.merchItems.map((line) => ({ ...line, order })),
  )

  async function mark(id: string, status: 'COLLECTED' | 'PENDING') {
    setBusy(id)
    setError(null)

    try {
      await setPickupStatus(id, status)
      orders.reload()
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : 'That did not take hold.',
      )
    } finally {
      setBusy(null)
    }
  }

  if (orders.loading) {
    return (
      <p className="text-vellum-400/60 py-6 text-center text-sm italic">
        Counting the crates…
      </p>
    )
  }

  if (error) {
    return <p className="text-oxblood-300 py-6 text-center text-sm">{error}</p>
  }

  if (lines.length === 0) {
    return (
      <p className="text-vellum-400/60 py-6 text-center text-sm italic">
        Nobody is waiting for anything.
      </p>
    )
  }

  return (
    <ul className="divide-canopy-800/70 divide-y">
      {lines.map((line) => (
        <li
          key={line.id}
          className="flex flex-wrap items-center justify-between gap-3 py-3"
        >
          <div className="min-w-0">
            <p className="text-vellum-200 text-sm">
              {line.quantity} × {line.merch.name}
              {(line.selectedSize || line.selectedColor) && (
                <span className="text-vellum-400/60">
                  {' '}
                  (
                  {[line.selectedSize, line.selectedColor]
                    .filter(Boolean)
                    .join(', ')}
                  )
                </span>
              )}
            </p>
            <p className="text-vellum-400/60 text-xs">
              {line.order.user?.fullName ?? 'Someone'} ·{' '}
              {line.order.user?.email}
            </p>
          </div>

          <Button
            variant="outline"
            disabled={busy === line.id}
            onClick={() =>
              mark(
                line.id,
                line.pickupStatus === 'COLLECTED' ? 'PENDING' : 'COLLECTED',
              )
            }
            className={`font-display shrink-0 rounded-none text-[0.62rem] tracking-[0.2em] uppercase ${
              line.pickupStatus === 'COLLECTED'
                ? 'border-moss-600/50 bg-canopy-950/60 text-moss-300'
                : 'border-gold-700/50 bg-canopy-950/60 text-gold-300'
            }`}
          >
            {line.pickupStatus === 'COLLECTED' ? 'Put it back' : 'Handed over'}
          </Button>
        </li>
      ))}
    </ul>
  )
}
