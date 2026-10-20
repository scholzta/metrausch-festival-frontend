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
import { useAuth } from '@/context/auth-context.tsx'
import type { Role } from '@/lib/auth.ts'

const ROLE_LABELS: Record<Role, string> = {
  USER: 'Guest',
  MODERATOR: 'Moderator',
  ADMIN: 'Administrator',
}

const ROLE_NOTES: Record<Role, string> = {
  USER: 'Tickets, favourites and orders are yours to keep.',
  MODERATOR:
    'You work the gate: check-in, merch pickup, and the lost and found.',
  ADMIN: 'You may change the role of anyone, and see every account.',
}

export default function AccountPage() {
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
            The Ledger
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
                {ROLE_LABELS[user.role]}
              </Badge>
            </div>
            <CardDescription className="text-vellum-400/70">
              {ROLE_NOTES[user.role]}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-vellum-400/50 font-display text-[0.62rem] tracking-[0.24em] uppercase">
                  Role
                </dt>
                <dd className="text-vellum-200 mt-1 text-sm">
                  {ROLE_LABELS[user.role]}
                </dd>
              </div>
              <div>
                <dt className="text-vellum-400/50 font-display text-[0.62rem] tracking-[0.24em] uppercase">
                  Since
                </dt>
                <dd className="text-vellum-200 mt-1 text-sm">
                  {new Date(user.createdAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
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
                  <Link to="/moderation">The gate</Link>
                </Button>
              )}

              {user.role === 'ADMIN' && (
                <Button
                  asChild
                  variant="outline"
                  className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
                >
                  <Link to="/admin">The keep</Link>
                </Button>
              )}

              <Button
                onClick={onLogout}
                variant="ghost"
                className="text-vellum-400/70 hover:text-oxblood-300 font-display rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                Sign out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
