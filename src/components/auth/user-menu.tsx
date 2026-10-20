import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { LogOut, Settings, Shield, User } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/auth-context.tsx'

export function UserMenu() {
  const { t } = useTranslation()
  const { user, logout, isStaff } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <Button
        asChild
        variant="outline"
        size="lg"
        className="border-moss-600/60 bg-canopy-900/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 hidden rounded-none text-[0.68rem] tracking-[0.24em] uppercase sm:inline-flex"
      >
        <Link to="/login">{t('auth.signIn')}</Link>
      </Button>
    )
  }

  async function onSignOut() {
    await logout()
    navigate('/', { replace: true })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="lg"
          className="border-moss-600/60 bg-canopy-900/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 hidden rounded-none text-[0.68rem] tracking-[0.24em] uppercase sm:inline-flex"
        >
          <span className="border-gold-700/50 text-gold-300 flex size-5 items-center justify-center rounded-full border text-[0.6rem]">
            {initials(user.fullName)}
          </span>
          {user.fullName}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="border-moss-600/50 bg-canopy-900/98 w-60 rounded-none"
      >
        <DropdownMenuLabel className="text-vellum-400/70 font-display text-[0.58rem] tracking-[0.22em] uppercase">
          {user.email}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-canopy-700/70" />

        <DropdownMenuItem
          asChild
          className="font-display text-[0.66rem] tracking-[0.2em] uppercase"
        >
          <Link to="/account">
            <User className="size-3.5" />
            {t('account.theVault')}
          </Link>
        </DropdownMenuItem>

        {isStaff && (
          <DropdownMenuItem
            asChild
            className="font-display text-[0.66rem] tracking-[0.2em] uppercase"
          >
            <Link to="/dashboard/ticket-orders">
              <Shield className="size-3.5" />
              {t('account.moderatorDashboard')}
            </Link>
          </DropdownMenuItem>
        )}

        {user.role === 'ADMIN' && (
          <DropdownMenuItem
            asChild
            className="font-display text-[0.66rem] tracking-[0.2em] uppercase"
          >
            <Link to="/admin">
              <Shield className="size-3.5" />
              {t('account.adminDashboard')}
            </Link>
          </DropdownMenuItem>
        )}

        <DropdownMenuItem
          asChild
          className="font-display text-[0.66rem] tracking-[0.2em] uppercase"
        >
          <Link to="/settings">
            <Settings className="size-3.5" />
            {t('account.settings')}
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator className="bg-canopy-700/70" />

        <DropdownMenuItem
          onSelect={() => {
            void onSignOut()
          }}
          className="text-oxblood-300 font-display text-[0.66rem] tracking-[0.2em] uppercase"
        >
          <LogOut className="size-3.5" />
          {t('account.signOut')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The initials shown in the seal. */
function initials(fullName: string): string {
  return fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}
