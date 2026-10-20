import { Badge } from '@/components/ui/badge'
import { isStillValid, validDaysLabel } from '@/lib/festival.ts'
import type { Ticket } from '@/lib/tickets.ts'

/**
 * A single ticket, as it is kept in the vault: what kind it is, who it is
 * for, whether it is still good, and whether it has been paid for.
 */
export function TicketCard({ ticket }: { ticket: Ticket }) {
  const stillValid = isStillValid(ticket.kind.validDays)

  return (
    <li className="border-canopy-700/70 bg-canopy-900/50 rounded-none border">
      <div className="flex flex-wrap items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="font-display text-vellum-100 text-lg tracking-[0.12em] uppercase">
            {ticket.kind.name}
          </p>
          <p className="text-vellum-400/70 mt-1 text-sm">
            {validDaysLabel(ticket.kind.validDays)}
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-display shrink-0 rounded-none text-[0.58rem] tracking-[0.2em] uppercase ${
            ticket.isPaid
              ? 'border-moss-600/50 text-moss-300'
              : 'border-gold-700/50 text-gold-300'
          }`}
        >
          {ticket.isPaid ? 'Paid' : 'Not paid'}
        </Badge>
      </div>

      {/* the perforation */}
      <div className="border-canopy-800/80 relative border-t border-dashed px-5" />

      <dl className="grid gap-x-6 gap-y-3 p-5 sm:grid-cols-2">
        <Row label="Guest">
          {ticket.guestName ?? 'Nobody named'}
          {ticket.underAge && (
            <Badge
              variant="outline"
              className="border-oxblood-500/50 text-oxblood-300 font-display ml-2 rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
            >
              Under age
            </Badge>
          )}
        </Row>

        {ticket.guestBirthdate && (
          <Row label="Born">{ticket.guestBirthdate}</Row>
        )}

        <Row label="Still valid">
          {stillValid ? (
            <span className="text-moss-300">Yes</span>
          ) : (
            <span className="text-oxblood-300">No — the day has passed</span>
          )}
        </Row>

        <Row label="Used">
          {ticket.isUsed ? (
            <span className="text-moss-300">
              Yes{ticket.usedAt ? `, on ${formatDate(ticket.usedAt)}` : ''}
            </span>
          ) : (
            <span className="text-vellum-400/70">Not yet</span>
          )}
        </Row>

        {ticket.paidAt && (
          <Row label="Paid on">{formatDate(ticket.paidAt)}</Row>
        )}

        <Row label="Code">
          <span className="text-gold-300">{ticket.code}</span>
        </Row>
      </dl>
    </li>
  )
}

function Row({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-baseline gap-3">
      <dt className="text-vellum-400/50 font-display w-24 shrink-0 text-[0.62rem] tracking-[0.22em] uppercase">
        {label}
      </dt>
      <dd className="text-vellum-200 min-w-0 text-sm">{children}</dd>
    </div>
  )
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
