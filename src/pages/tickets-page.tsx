import { useState } from 'react'
import { Link } from 'react-router'
import { Trash2 } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PageHeader } from '@/components/layout/page-header'
import { useAuth } from '@/context/auth-context.tsx'
import { useApi } from '@/hooks/use-api.ts'
import { useTicketSelection } from '@/hooks/use-ticket-selection.ts'
import { ApiError } from '@/lib/api.ts'
import {
  checkoutTickets,
  daysLabel,
  type Ticket,
  type TicketKind,
} from '@/lib/tickets.ts'

export default function TicketsPage() {
  const { user } = useAuth()
  const kinds = useApi<{ data: TicketKind[] }>('/tickets/kinds')
  const mine = useApi<{ data: Ticket[] }>('/tickets/mine')
  const selection = useTicketSelection()

  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function onCheckout() {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const result = await checkoutTickets(
        selection.lines.map((line) => ({
          kindId: line.kindId,
          guestName: line.guestName,
          guestBirthdate: line.guestBirthdate,
        })),
      )

      selection.clear()
      setNotice(
        `${result.tickets.length} ${result.tickets.length === 1 ? 'ticket is' : 'tickets are'} bought. They are waiting for you at the gate.`,
      )
      mine.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : 'The tickets could not be bought.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <PageHeader
          eyebrow="The Gate"
          title="Tickets"
          note="Choose your tickets, say who they are for, and then pay for them at the gate."
        />

        {notice && (
          <p
            role="status"
            className="border-moss-600/50 bg-moss-600/10 text-moss-300 mt-10 border px-4 py-3 text-sm"
          >
            {notice}
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 mt-10 border px-4 py-3 text-sm"
          >
            {error}
          </p>
        )}

        {!user && (
          <p className="text-vellum-400/70 mt-10 text-center text-sm italic">
            You need an account to buy a ticket.{' '}
            <Link
              to="/login"
              className="text-gold-400 underline-offset-4 hover:underline"
            >
              Sign in
            </Link>{' '}
            or{' '}
            <Link
              to="/register"
              className="text-gold-400 underline-offset-4 hover:underline"
            >
              make one
            </Link>
            .
          </p>
        )}

        {/* ── First: choose ──────────────────────────────────────── */}
        <h2 className="font-display text-vellum-100 mt-14 text-2xl tracking-[0.14em] uppercase">
          First, choose
        </h2>

        {kinds.loading && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="border-canopy-700/70 bg-canopy-900/50 h-40 rounded-none border"
              />
            ))}
          </div>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {(kinds.data?.data ?? []).map((kind) => (
            <Card
              key={kind.id}
              className="group border-canopy-700/70 bg-canopy-900/50 hover:border-gold-700/60 relative overflow-hidden rounded-none transition-colors duration-300"
            >
              <span className="via-gold-500/60 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.12em] uppercase">
                    {kind.name}
                  </CardTitle>
                  <span className="text-gold-300 font-display text-lg">
                    {(kind.priceCents / 100).toLocaleString('de-DE', {
                      style: 'currency',
                      currency: 'EUR',
                    })}
                  </span>
                </div>
                <CardDescription className="text-vellum-400/70">
                  {kind.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Badge
                  variant="outline"
                  className="border-moss-600/50 text-moss-300 font-display rounded-none text-[0.58rem] tracking-[0.2em] uppercase"
                >
                  {daysLabel(kind.validDays)}
                </Badge>
                <Button
                  onClick={() => selection.add(kind)}
                  disabled={!user}
                  className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.66rem] font-semibold tracking-[0.24em] uppercase"
                >
                  Add one
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ── Then: say who for ───────────────────────────────────── */}
        <h2 className="font-display text-vellum-100 mt-14 text-2xl tracking-[0.14em] uppercase">
          Then, say who for
        </h2>

        <p className="text-vellum-400/70 mt-2 text-sm italic">
          Every ticket needs the name and the birthdate of the guest who will
          use it. Nothing is bought until you have finished.
        </p>

        {selection.lines.length === 0 ? (
          <p className="text-vellum-400/60 mt-6 text-sm italic">
            You have chosen no tickets yet.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {selection.lines.map((line) => (
              <li
                key={line.id}
                className="border-canopy-700/70 bg-canopy-900/50 rounded-none border p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                    {line.kindName}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-gold-300 font-display text-sm">
                      {(line.priceCents / 100).toLocaleString('de-DE', {
                        style: 'currency',
                        currency: 'EUR',
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() => selection.remove(line.id)}
                      aria-label={`Put the ${line.kindName} back`}
                      className="text-vellum-400/50 hover:text-oxblood-300 flex size-7 items-center justify-center"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor={`name-${line.id}`}
                      className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
                    >
                      Name of the guest
                    </Label>
                    <Input
                      id={`name-${line.id}`}
                      required
                      maxLength={120}
                      value={line.guestName}
                      onChange={(event) =>
                        selection.update(line.id, {
                          guestName: event.target.value,
                        })
                      }
                      className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
                      placeholder="Who is it for?"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor={`birthdate-${line.id}`}
                      className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
                    >
                      Birthdate
                    </Label>
                    <Input
                      id={`birthdate-${line.id}`}
                      type="date"
                      required
                      value={line.guestBirthdate}
                      onChange={(event) =>
                        selection.update(line.id, {
                          guestBirthdate: event.target.value,
                        })
                      }
                      className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* ── Then: check out ─────────────────────────────────────── */}
        {selection.lines.length > 0 && (
          <Card className="border-gold-700/50 bg-canopy-900/50 mt-6 rounded-none">
            <CardContent className="flex flex-wrap items-center justify-between gap-5 pt-6">
              <div>
                <p className="font-display text-vellum-400/70 text-[0.66rem] tracking-[0.24em] uppercase">
                  To pay at the gate
                </p>
                <p className="text-gold-300 font-display mt-1 text-2xl">
                  {(selection.totalCents / 100).toLocaleString('de-DE', {
                    style: 'currency',
                    currency: 'EUR',
                  })}
                </p>
                <p className="text-vellum-400/50 mt-1 text-xs">
                  {selection.lines.length}{' '}
                  {selection.lines.length === 1 ? 'ticket' : 'tickets'}
                </p>
              </div>

              <Button
                onClick={onCheckout}
                disabled={busy || !selection.ready || !user}
                className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 disabled:border-canopy-700 disabled:from-canopy-800/70 disabled:to-canopy-800/70 disabled:text-gold-300/90 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase disabled:opacity-100"
                size="lg"
              >
                {busy ? 'Buying…' : 'Check out'}
              </Button>
            </CardContent>
          </Card>
        )}

        {!selection.ready && selection.lines.length > 0 && (
          <p className="text-moss-300/80 mt-3 text-center text-sm italic">
            Fill in the name and the birthdate of every guest to check out.
          </p>
        )}

        {/* ── The tickets that are bought ──────────────────────────── */}
        <h2 className="font-display text-vellum-100 mt-16 text-2xl tracking-[0.14em] uppercase">
          Your tickets
        </h2>

        {mine.loading && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            Looking through your tickets…
          </p>
        )}

        {!mine.loading && (mine.data?.data ?? []).length === 0 && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            You have no tickets yet.
          </p>
        )}

        <ul className="mt-4 space-y-3">
          {(mine.data?.data ?? []).map((ticket) => (
            <li
              key={ticket.id}
              className="border-canopy-700/70 bg-canopy-900/50 flex flex-wrap items-center justify-between gap-3 rounded-none border p-4"
            >
              <div className="min-w-0">
                <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                  {ticket.kind.name}
                </p>
                <p className="text-vellum-400/60 mt-0.5 text-xs">
                  {ticket.guestName ?? 'Nobody named'} · code{' '}
                  <span className="text-gold-300">{ticket.code}</span>
                  {ticket.guestBirthdate && ` · born ${ticket.guestBirthdate}`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {ticket.underAge && (
                  <Badge
                    variant="outline"
                    className="border-oxblood-500/50 text-oxblood-300 font-display rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
                  >
                    Under age
                  </Badge>
                )}
                {ticket.isPaid ? (
                  <Badge
                    variant="outline"
                    className="border-moss-600/50 text-moss-300 font-display rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
                  >
                    Paid
                  </Badge>
                ) : (
                  <Badge
                    variant="outline"
                    className="border-gold-700/50 text-gold-300 font-display rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
                  >
                    Unpaid
                  </Badge>
                )}
                {ticket.isUsed && (
                  <Badge
                    variant="outline"
                    className="border-moss-600/50 text-moss-300 font-display rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
                  >
                    Used
                  </Badge>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
