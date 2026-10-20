import { useState } from 'react'
import { Link } from 'react-router'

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
import { ApiError } from '@/lib/api.ts'
import {
  daysLabel,
  purchaseTickets,
  setTicketGuest,
  type Ticket,
  type TicketKind,
} from '@/lib/tickets.ts'

export default function TicketsPage() {
  const { user } = useAuth()
  const kinds = useApi<{ data: TicketKind[] }>('/tickets/kinds')
  const mine = useApi<{ data: Ticket[] }>('/tickets/mine')
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function onBuy(kind: TicketKind) {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const result = await purchaseTickets(kind.id, 1)
      setNotice(`${kind.name} is yours. Tell us who it is for, below.`)
      mine.reload()
      return result.tickets.length
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : 'The ticket could not be bought.',
      )
      return 0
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
          note="Buy a ticket, then say who it is for. A ticket is only good with a name on it."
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

        {/* ── Step one: buy ───────────────────────────────────────── */}
        <h2 className="font-display text-vellum-100 mt-14 text-2xl tracking-[0.14em] uppercase">
          First, buy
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
                  onClick={() => onBuy(kind)}
                  disabled={busy || !user}
                  className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.66rem] font-semibold tracking-[0.24em] uppercase"
                >
                  Buy one
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ── Step two: name the guest ─────────────────────────────── */}
        <h2 className="font-display text-vellum-100 mt-14 text-2xl tracking-[0.14em] uppercase">
          Then, say who for
        </h2>

        <p className="text-vellum-400/70 mt-2 text-sm italic">
          Every ticket needs the name and the birthdate of the guest who will
          use it.
        </p>

        {mine.loading && (
          <p className="text-vellum-400/60 mt-8 text-sm italic">
            Looking through your tickets…
          </p>
        )}

        {!mine.loading && (mine.data?.data ?? []).length === 0 && (
          <p className="text-vellum-400/60 mt-8 text-sm italic">
            You have no tickets yet.
          </p>
        )}

        <ul className="mt-6 space-y-4">
          {(mine.data?.data ?? []).map((ticket) => (
            <TicketRow
              key={ticket.id}
              ticket={ticket}
              onSaved={() => mine.reload()}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

function TicketRow({
  ticket,
  onSaved,
}: {
  ticket: Ticket
  onSaved: () => void
}) {
  const [name, setName] = useState(ticket.guestName ?? '')
  const [birthdate, setBirthdate] = useState(ticket.guestBirthdate ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function save() {
    setBusy(true)
    setError(null)

    try {
      await setTicketGuest(ticket.id, name, birthdate)
      onSaved()
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That could not be saved.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <li className="border-canopy-700/70 bg-canopy-900/50 rounded-none border p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
            {ticket.kind.name}
          </p>
          <p className="text-vellum-400/60 mt-0.5 text-xs">
            {daysLabel(ticket.kind.validDays)} · code{' '}
            <span className="text-gold-300">{ticket.code}</span>
          </p>
        </div>

        {ticket.isCheckedIn ? (
          <Badge
            variant="outline"
            className="border-moss-600/50 text-moss-300 font-display rounded-none text-[0.58rem] tracking-[0.2em] uppercase"
          >
            Used
          </Badge>
        ) : ticket.complete ? (
          <Badge
            variant="outline"
            className="border-gold-700/50 text-gold-300 font-display rounded-none text-[0.58rem] tracking-[0.2em] uppercase"
          >
            Named and ready
          </Badge>
        ) : (
          <Badge
            variant="outline"
            className="border-oxblood-500/40 text-oxblood-300 font-display rounded-none text-[0.58rem] tracking-[0.2em] uppercase"
          >
            Needs a name
          </Badge>
        )}
      </div>

      {ticket.complete ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="text-vellum-200">{ticket.guestName}</span>
          <span className="text-vellum-400/60">
            born {ticket.guestBirthdate}
          </span>
          {ticket.underAge && (
            <Badge
              variant="outline"
              className="border-oxblood-500/50 text-oxblood-300 font-display rounded-none text-[0.56rem] tracking-[0.2em] uppercase"
            >
              Under age
            </Badge>
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor={`name-${ticket.id}`}
                className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
              >
                Name of the guest
              </Label>
              <Input
                id={`name-${ticket.id}`}
                required
                maxLength={120}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
                placeholder="Who is it for?"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor={`birthdate-${ticket.id}`}
                className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
              >
                Birthdate
              </Label>
              <Input
                id={`birthdate-${ticket.id}`}
                type="date"
                required
                value={birthdate}
                onChange={(event) => setBirthdate(event.target.value)}
                className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-oxblood-300 text-sm">
              {error}
            </p>
          )}

          <Button
            onClick={save}
            disabled={busy || !name || !birthdate}
            className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 disabled:border-canopy-700 disabled:from-canopy-800/70 disabled:to-canopy-800/70 disabled:text-gold-300/90 rounded-none border bg-gradient-to-b text-[0.66rem] font-semibold tracking-[0.24em] uppercase disabled:opacity-100"
          >
            {busy ? 'Writing…' : 'Name the guest'}
          </Button>
        </div>
      )}
    </li>
  )
}
