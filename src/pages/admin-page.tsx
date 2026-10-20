import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { apiFetch } from '@/lib/api.ts'
import type { Role } from '@/lib/auth.ts'

interface AdminUser {
  id: string
  email: string
  fullName: string
  role: Role
  createdAt: string
  _count: { sessions: number; orders: number; tickets: number }
}

interface AdminStats {
  users: number
  moderators: number
  orders: number
  tickets: number
  checkedIn: number
  merch: number
}

/** The key of the word for each role, in the translation files. */
const ROLE_KEYS: Record<Role, string> = {
  USER: 'admin.role.guest',
  MODERATOR: 'admin.role.moderator',
  ADMIN: 'admin.role.admin',
}

export default function AdminPage() {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [changing, setChanging] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const users = useApi<{ data: AdminUser[] }>(
    `/admin/users${query ? `?search=${encodeURIComponent(query)}` : ''}`,
  )
  const stats = useApi<{ data: AdminStats }>('/admin/stats')

  const totals = useMemo(() => stats.data?.data, [stats.data])

  async function changeRole(user: AdminUser, role: Role) {
    setChanging(user.id)
    setError(null)

    try {
      await apiFetch(`/admin/users/${user.id}/role`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      })
      // Pull the list again so the row shows the new role.
      window.location.reload()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('admin.error'))
    } finally {
      setChanging(null)
    }
  }

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          eyebrow={t('admin.eyebrow')}
          title={t('admin.title')}
          note={t('admin.note')}
        />

        {/* ── Numbers ─────────────────────────────────────────────── */}
        {totals && (
          <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { key: 'admin.stats.accounts', value: totals.users },
              { key: 'admin.stats.staff', value: totals.moderators },
              { key: 'admin.stats.orders', value: totals.orders },
              { key: 'admin.stats.tickets', value: totals.tickets },
              { key: 'admin.stats.checkedIn', value: totals.checkedIn },
              { key: 'admin.stats.merch', value: totals.merch },
            ].map((stat) => (
              <Card
                key={stat.key}
                className="border-canopy-700/70 bg-canopy-900/50 rounded-none"
              >
                <CardContent className="pt-5">
                  <p className="text-gold-300 font-display text-2xl">
                    {stat.value}
                  </p>
                  <p className="text-vellum-400/60 font-display mt-1 text-[0.6rem] tracking-[0.22em] uppercase">
                    {t(stat.key)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* ── Accounts ────────────────────────────────────────────── */}
        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-8 rounded-none">
          <CardHeader>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
                  {t('admin.accounts.title')}
                </CardTitle>
                <CardDescription className="text-vellum-400/70">
                  {t('admin.accounts.note')}
                </CardDescription>
              </div>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  setQuery(search.trim())
                }}
                className="flex gap-2"
              >
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t('admin.accounts.searchPlaceholder')}
                  aria-label={t('admin.accounts.searchAria')}
                  className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-10 w-56 rounded-none"
                />
                <Button
                  type="submit"
                  variant="outline"
                  className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.62rem] tracking-[0.22em] uppercase"
                >
                  {t('admin.accounts.search')}
                </Button>
              </form>
            </div>
          </CardHeader>

          <CardContent>
            {error && (
              <p
                role="alert"
                className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 mb-4 border px-3 py-2 text-sm"
              >
                {error}
              </p>
            )}

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-display text-[0.62rem] tracking-[0.22em] uppercase">
                    {t('admin.table.person')}
                  </TableHead>
                  <TableHead className="font-display text-[0.62rem] tracking-[0.22em] uppercase">
                    {t('admin.table.role')}
                  </TableHead>
                  <TableHead className="font-display text-[0.62rem] tracking-[0.22em] uppercase">
                    {t('admin.table.sessions')}
                  </TableHead>
                  <TableHead className="font-display text-[0.62rem] tracking-[0.22em] uppercase">
                    {t('admin.table.tickets')}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(users.data?.data ?? []).map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <p className="text-vellum-200">{user.fullName}</p>
                      <p className="text-vellum-400/60 text-xs">{user.email}</p>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <select
                          value={user.role}
                          disabled={changing === user.id}
                          onChange={(event) =>
                            changeRole(user, event.target.value as Role)
                          }
                          aria-label={t('admin.roleAria', {
                            email: user.email,
                          })}
                          className="border-canopy-700/70 bg-canopy-950/60 text-vellum-200 focus-visible:border-moss-500 font-display h-8 rounded-none border px-2 text-[0.62rem] tracking-[0.18em] uppercase"
                        >
                          {(['USER', 'MODERATOR', 'ADMIN'] as Role[]).map(
                            (role) => (
                              <option key={role} value={role}>
                                {t(ROLE_KEYS[role])}
                              </option>
                            ),
                          )}
                        </select>
                      </div>
                    </TableCell>
                    <TableCell className="text-vellum-400/70">
                      {user._count.sessions}
                    </TableCell>
                    <TableCell className="text-vellum-400/70">
                      {user._count.tickets}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {users.loading && (
              <p className="text-vellum-400/60 py-8 text-center text-sm italic">
                {t('admin.loading')}
              </p>
            )}

            {users.error && (
              <p className="text-oxblood-300 py-8 text-center text-sm">
                {users.error}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
