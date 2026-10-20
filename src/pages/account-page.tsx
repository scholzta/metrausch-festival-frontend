import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { TicketCard } from '@/components/account/ticket-card'
import { useAuth } from '@/context/auth-context.tsx'
import { useApi } from '@/hooks/use-api.ts'
import { formatPrice, type Order } from '@/lib/merch.ts'
import type { Ticket } from '@/lib/tickets.ts'
import type { Role } from '@/lib/auth.ts'
import { localeFor } from '@/lib/locale.ts'

const ROLE_LABELS: Record<Role, string> = {
  USER: 'account.roles.user',
  MODERATOR: 'account.roles.moderator',
  ADMIN: 'account.roles.admin',
}

const ROLE_NOTES: Record<Role, string> = {
  USER: 'account.roleNotes.user',
  MODERATOR: 'account.roleNotes.moderator',
  ADMIN: 'account.roleNotes.admin',
}

export default function AccountPage() {
  const { t, i18n } = useTranslation()
  const { user, logout, isStaff } = useAuth()
  const navigate = useNavigate()

  if (!user) return null

  async function onLogout() {
    // Leave first: clearing the user would otherwise send the route guard
    // back to the sign-in page.
    navigate('/', { replace: true })
    await logout()
  }

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col items-center text-center">
          <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
            {t('account.theVault')}
          </span>
          <h1 className="font-display text-vellum-100 mt-3 text-4xl tracking-[0.16em] uppercase">
            {user.fullName}
          </h1>
          <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-56" />
        </div>

        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-10 rounded-none">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
                {user.email}
              </CardTitle>
              <Badge
                variant="outline"
                className="border-moss-500/50 bg-canopy-900/70 font-display text-fern-200 rounded-none px-2.5 py-0.5 text-[0.58rem] tracking-[0.2em] uppercase"
              >
                {t(ROLE_LABELS[user.role])}
              </Badge>
            </div>
            <CardDescription className="text-vellum-400/70">
              {t(ROLE_NOTES[user.role])}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-vellum-400/50 font-display text-[0.62rem] tracking-[0.24em] uppercase">
                  {t('account.role')}
                </dt>
                <dd className="text-vellum-200 mt-1 text-sm">
                  {t(ROLE_LABELS[user.role])}
                </dd>
              </div>
              <div>
                <dt className="text-vellum-400/50 font-display text-[0.62rem] tracking-[0.24em] uppercase">
                  {t('account.since')}
                </dt>
                <dd className="text-vellum-200 mt-1 text-sm">
                  {new Date(user.createdAt).toLocaleDateString(
                    localeFor(i18n.language),
                    {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    },
                  )}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 pt-1">
              {isStaff && (
                <Button
                  asChild
                  variant="outline"
                  className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
                >
                  <Link to="/dashboard/ticket-orders">
                    {t('account.theTools')}
                  </Link>
                </Button>
              )}

              {user.role === 'ADMIN' && (
                <Button
                  asChild
                  variant="outline"
                  className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
                >
                  <Link to="/admin">{t('account.theKeep')}</Link>
                </Button>
              )}

              <Button
                onClick={onLogout}
                variant="ghost"
                className="text-vellum-400/70 hover:text-oxblood-300 font-display rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                {t('account.signOut')}
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-10 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
              {t('account.yourTickets')}
            </CardTitle>
            <CardDescription className="text-vellum-400/70">
              {t('account.yourTicketsNote')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tickets />
          </CardContent>
        </Card>

        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-10 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
              {t('account.yourOrders')}
            </CardTitle>
            <CardDescription className="text-vellum-400/70">
              {t('account.yourOrdersNote')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Orders />
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function Tickets() {
  const { t } = useTranslation()
  const { data, loading, error } = useApi<{ data: Ticket[] }>('/tickets/mine')

  if (loading) {
    return (
      <p className="text-vellum-400/60 py-6 text-center text-sm italic">
        {t('account.lookingForTickets')}
      </p>
    )
  }

  if (error) {
    return <p className="text-oxblood-300 py-6 text-center text-sm">{error}</p>
  }

  const tickets = data?.data ?? []

  if (tickets.length === 0) {
    return (
      <p className="text-vellum-400/60 py-6 text-center text-sm italic">
        {t('account.noTickets')}
      </p>
    )
  }

  return (
    <ul className="space-y-5">
      {tickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} />
      ))}
    </ul>
  )
}

function Orders() {
  const { t, i18n } = useTranslation()
  const { data, loading, error } = useApi<{ data: Order[] }>('/orders')

  if (loading) {
    return (
      <p className="text-vellum-400/60 py-6 text-center text-sm italic">
        {t('account.lookingInLedger')}
      </p>
    )
  }

  if (error) {
    return <p className="text-oxblood-300 py-6 text-center text-sm">{error}</p>
  }

  const orders = data?.data ?? []

  if (orders.length === 0) {
    return (
      <p className="text-vellum-400/60 py-6 text-center text-sm italic">
        {t('account.noOrders')}
      </p>
    )
  }

  return (
    <ul className="space-y-6">
      {orders.map((order) => (
        <li key={order.id} className="border-canopy-800/70 border-b pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-vellum-400/60 text-xs tracking-[0.2em] uppercase">
              {t('account.ordered')}{' '}
              {new Date(order.createdAt).toLocaleDateString(
                localeFor(i18n.language),
                {
                  day: 'numeric',
                  month: 'long',
                },
              )}
            </p>
            <span className="text-gold-300 font-display text-lg">
              {formatPrice(order.totalCents, localeFor(i18n.language))}
            </span>
          </div>

          <ul className="mt-3 space-y-2">
            {order.merchItems.map((line) => (
              <li
                key={line.id}
                className="flex flex-wrap items-baseline justify-between gap-3 text-sm"
              >
                <span className="text-vellum-200">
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
                </span>
                <Badge
                  variant="outline"
                  className={`font-display rounded-none text-[0.56rem] tracking-[0.2em] uppercase ${
                    line.pickupStatus === 'COLLECTED'
                      ? 'border-moss-600/50 text-moss-300'
                      : line.pickupStatus === 'CANCELLED'
                        ? 'border-oxblood-500/40 text-oxblood-300'
                        : 'border-gold-700/50 text-gold-300'
                  }`}
                >
                  {line.pickupStatus === 'COLLECTED'
                    ? t('account.collected')
                    : line.pickupStatus === 'CANCELLED'
                      ? t('account.cancelled')
                      : t('account.waitingForYou')}
                </Badge>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}
