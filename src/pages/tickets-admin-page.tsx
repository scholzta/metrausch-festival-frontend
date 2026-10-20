import { useState } from 'react'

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
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import {
  createTicketKind,
  DAY_NAMES,
  daysLabel,
  lookupTicket,
  setTicketFlags,
  updateTicketKind,
  type StaffTicket,
  type StaffTicketKind,
} from '@/lib/tickets.ts'

const fieldClass =
  'border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none'

const labelClass =
  'font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase'

export default function TicketsAdminPage() {
  const kinds = useApi<{ data: StaffTicketKind[] }>('/staff/ticket-kinds')
  const tickets = useApi<{ data: StaffTicket[] }>('/staff/tickets')

  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [flagging, setFlagging] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [code, setCode] = useState('')
  const [found, setFound] = useState<StaffTicket | null>(null)

  const items = kinds.data?.data ?? []
  const editing = items.find((kind) => kind.id === editingId) ?? null

  async function onCreate(input: {
    name: string
    description?: string
    priceCents: number
    validDays: number[]
    isActive: boolean
  }) {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const kind = editingId
        ? await updateTicketKind(editingId, input)
        : await createTicketKind(input)

      setNotice(
        editingId
          ? `${kind.name} has been changed.`
          : `${kind.name} is on sale.`,
      )
      setEditingId(null)
      kinds.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That did not take hold.',
      )
    } finally {
      setBusy(false)
    }
  }

  async function onLookup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setFound(null)

    try {
      setFound(await lookupTicket(code.trim()))
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : 'No ticket answers to that code.',
      )
    }
  }

  async function onFlag(
    ticketId: string,
    flags: { isPaid?: boolean; isUsed?: boolean },
  ) {
    setError(null)
    setFlagging(ticketId)

    try {
      await setTicketFlags(ticketId, flags)
      tickets.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That did not take hold.',
      )
    } finally {
      setFlagging(null)
    }
  }

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <PageHeader
          eyebrow="The Gate"
          title="Tickets"
          note="The kinds of ticket on sale, and who is coming through the gate."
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

        {/* ── The gate ────────────────────────────────────────────── */}
        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-10 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
              The gate
            </CardTitle>
            <CardDescription className="text-vellum-400/70">
              Look a ticket up by the code the guest shows, or hand over a
              ticket from the list.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={onLookup} className="flex flex-wrap gap-3">
              <Input
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="ABC12345"
                aria-label="Ticket code"
                className={`${fieldClass} max-w-[12rem] uppercase`}
              />
              <Button
                type="submit"
                variant="outline"
                className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.66rem] tracking-[0.22em] uppercase"
              >
                Look it up
              </Button>
            </form>

            {found && (
              <div className="border-moss-600/50 bg-canopy-950/60 rounded-none border p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                      {found.guestName ?? 'Nobody named'}
                    </p>
                    <p className="text-vellum-400/60 mt-1 text-xs">
                      {found.kind.name} · code {found.code}
                      {found.guestBirthdate &&
                        ` · born ${found.guestBirthdate}`}
                    </p>
                  </div>
                  {found.underAge && (
                    <Badge
                      variant="outline"
                      className="border-oxblood-500/50 text-oxblood-300 font-display rounded-none text-[0.56rem] tracking-[0.2em] uppercase"
                    >
                      Under age
                    </Badge>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-5">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={found.isPaid}
                      onChange={(event) =>
                        onFlag(found.id, { isPaid: event.target.checked })
                      }
                      className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
                    />
                    <span className="font-display text-vellum-400/80 text-[0.62rem] tracking-[0.2em] uppercase">
                      Paid
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={found.isUsed}
                      onChange={(event) =>
                        onFlag(found.id, { isUsed: event.target.checked })
                      }
                      className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
                    />
                    <span className="font-display text-vellum-400/80 text-[0.62rem] tracking-[0.2em] uppercase">
                      Used
                    </span>
                  </label>
                </div>
              </div>
            )}

            <div>
              <h3 className="font-display text-vellum-400/70 text-[0.66rem] tracking-[0.24em] uppercase">
                Every ticket
              </h3>

              {tickets.loading && (
                <p className="text-vellum-400/60 mt-3 text-sm italic">
                  Looking at the list…
                </p>
              )}

              {!tickets.loading && (tickets.data?.data ?? []).length === 0 && (
                <p className="text-vellum-400/60 mt-3 text-sm italic">
                  Nobody has a ticket yet.
                </p>
              )}

              <ul className="mt-3 space-y-2">
                {(tickets.data?.data ?? []).map((ticket) => (
                  <li
                    key={ticket.id}
                    className="border-canopy-700/70 bg-canopy-900/50 flex flex-wrap items-center justify-between gap-3 rounded-none border p-3"
                  >
                    <div className="min-w-0">
                      <p className="text-vellum-200 text-sm">
                        {ticket.guestName ?? 'Nobody named yet'}{' '}
                        <span className="text-vellum-400/50 text-xs">
                          {ticket.kind.name} · {ticket.code}
                        </span>
                      </p>
                      <p className="text-vellum-400/50 mt-0.5 text-xs">
                        {ticket.user.fullName} · {ticket.user.email}
                      </p>
                      {ticket.underAge && (
                        <Badge
                          variant="outline"
                          className="border-oxblood-500/50 text-oxblood-300 font-display mt-1 rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
                        >
                          Under age
                        </Badge>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-5">
                      <label className="flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          checked={ticket.isPaid}
                          disabled={flagging === ticket.id}
                          onChange={(event) =>
                            onFlag(ticket.id, { isPaid: event.target.checked })
                          }
                          className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
                        />
                        <span className="font-display text-vellum-400/80 text-[0.6rem] tracking-[0.2em] uppercase">
                          Paid
                        </span>
                      </label>

                      <label className="flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          checked={ticket.isUsed}
                          disabled={flagging === ticket.id}
                          onChange={(event) =>
                            onFlag(ticket.id, { isUsed: event.target.checked })
                          }
                          className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
                        />
                        <span className="font-display text-vellum-400/80 text-[0.6rem] tracking-[0.2em] uppercase">
                          Used
                        </span>
                      </label>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* ── The catalogue ───────────────────────────────────────── */}
        <h2 className="font-display text-vellum-100 mt-14 text-2xl tracking-[0.14em] uppercase">
          The kinds on sale
        </h2>

        <NewKindForm
          busy={busy}
          editing={editing}
          onCancel={() => setEditingId(null)}
          onSubmit={onCreate}
        />

        <ul className="mt-6 space-y-2">
          {items.map((kind) => (
            <li
              key={kind.id}
              className="border-canopy-700/70 bg-canopy-900/50 flex flex-wrap items-center justify-between gap-3 rounded-none border p-4"
            >
              <div className="min-w-0">
                <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                  {kind.name}
                </p>
                <p className="text-vellum-400/60 mt-0.5 text-xs">
                  {(kind.priceCents / 100).toLocaleString('de-DE', {
                    style: 'currency',
                    currency: 'EUR',
                  })}{' '}
                  · {daysLabel(kind.validDays)} · {kind._count?.tickets ?? 0}{' '}
                  sold
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Badge
                  variant="outline"
                  className={`font-display rounded-none text-[0.56rem] tracking-[0.2em] uppercase ${
                    kind.isActive
                      ? 'border-moss-600/50 text-moss-300'
                      : 'border-canopy-600/50 text-vellum-400/60'
                  }`}
                >
                  {kind.isActive ? 'On sale' : 'Taken down'}
                </Badge>

                <Button
                  variant="ghost"
                  onClick={() => {
                    setEditingId(kind.id)
                    setNotice(null)
                    setError(null)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.6rem] tracking-[0.2em] uppercase"
                >
                  Change
                </Button>

                <Button
                  variant="ghost"
                  onClick={() =>
                    updateTicketKind(kind.id, { isActive: !kind.isActive })
                      .then(() => kinds.reload())
                      .catch((caught) =>
                        setError(
                          caught instanceof ApiError
                            ? caught.reason
                            : 'That did not take hold.',
                        ),
                      )
                  }
                  className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.6rem] tracking-[0.2em] uppercase"
                >
                  {kind.isActive ? 'Take down' : 'Put up'}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function NewKindForm({
  busy,
  editing,
  onCancel,
  onSubmit,
}: {
  busy: boolean
  editing: StaffTicketKind | null
  onCancel: () => void
  onSubmit: (input: {
    name: string
    description?: string
    priceCents: number
    validDays: number[]
    isActive: boolean
  }) => void
}) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [days, setDays] = useState<number[]>([])
  const [lastEditing, setLastEditing] = useState(editing)

  if (editing !== lastEditing) {
    setLastEditing(editing)
    setName(editing?.name ?? '')
    setDescription(editing?.description ?? '')
    setPrice(
      editing ? (editing.priceCents / 100).toFixed(2).replace('.', ',') : '',
    )
    setDays(editing?.validDays ?? [])
  }

  function toggleDay(day: number) {
    setDays((current) =>
      current.includes(day)
        ? current.filter((d) => d !== day)
        : [...current, day].sort(),
    )
  }

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 mt-5 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          {editing ? 'Change this kind' : 'A new kind of ticket'}
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          A name, a price, and the days it covers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit({
              name,
              description: description || undefined,
              priceCents: Math.round(Number(price.replace(',', '.')) * 100),
              validDays: days,
              isActive: editing?.isActive ?? true,
            })
          }}
          className="space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="kind-name" className={labelClass}>
                Name
              </Label>
              <Input
                id="kind-name"
                required
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={fieldClass}
                placeholder="Weekend"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="kind-price" className={labelClass}>
                Price in euros
              </Label>
              <Input
                id="kind-price"
                required
                inputMode="decimal"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                className={fieldClass}
                placeholder="99.00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="kind-description" className={labelClass}>
              Description
            </Label>
            <Input
              id="kind-description"
              maxLength={500}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className={fieldClass}
              placeholder="Friday and Saturday, the busiest two days."
            />
          </div>

          <fieldset>
            <legend className={labelClass}>Days it covers</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {DAY_NAMES.map((day, index) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(index)}
                  aria-pressed={days.includes(index)}
                  className={`font-display rounded-none border px-3 py-1.5 text-[0.62rem] tracking-[0.16em] uppercase transition-colors duration-300 ${
                    days.includes(index)
                      ? 'border-gold-400/80 bg-gold-500/15 text-gold-200'
                      : 'border-canopy-700/70 text-vellum-400/75 hover:border-gold-700/60 hover:text-gold-300'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
            <p className="text-vellum-400/50 mt-2 text-xs">
              None at all makes it a ticket of support rather than a ticket for
              a day.
            </p>
          </fieldset>

          <div className="flex flex-wrap gap-3">
            <Button
              type="submit"
              disabled={busy}
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 flex-1 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
              size="lg"
            >
              {busy
                ? 'Writing…'
                : editing
                  ? 'Save the changes'
                  : 'Put it on sale'}
            </Button>

            {editing && (
              <Button
                type="button"
                onClick={onCancel}
                variant="ghost"
                className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                Leave it be
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
