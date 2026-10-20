import { Link, useNavigate } from 'react-router'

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
import type { Role } from '@/lib/auth.ts'

const ROLE_LABELS: Record<Role, string> = {
  USER: 'Guest',
  MODERATOR: 'Moderator',
  ADMIN: 'Administrator',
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

export function UserMenu() {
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
        <Link to="/login">Sign in</Link>
      </Button>
    )
  }

  async function onSignOut() {
    // Leave first, or the route guard sends the visitor back to sign-in.
    navigate('/', { replace: true })
    await logout()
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
        className="border-moss-600/50 bg-canopy-900/98 rounded-none"
      >
        <DropdownMenuLabel className="font-display text-vellum-300 text-[0.62rem] tracking-[0.22em] uppercase">
          {ROLE_LABELS[user.role]}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-canopy-700/70" />

        <DropdownMenuItem
          asChild
          className="font-display text-[0.68rem] tracking-[0.2em] uppercase"
        >
          <Link to="/account">Your ledger</Link>
        </DropdownMenuItem>

        {isStaff && (
          <>
            <DropdownMenuItem
              asChild
              className="font-display text-[0.68rem] tracking-[0.2em] uppercase"
            >
              <Link to="/moderation">The gate</Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              asChild
              className="font-display text-[0.68rem] tracking-[0.2em] uppercase"
            >
              <Link to="/moderation/programme">Add to the bill</Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              asChild
              className="font-display text-[0.68rem] tracking-[0.2em] uppercase"
            >
              <Link to="/moderation/schedule">Set a time and a place</Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              asChild
              className="font-display text-[0.68rem] tracking-[0.2em] uppercase"
            >
              <Link to="/moderation/merch">The stall</Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              asChild
              className="font-display text-[0.68rem] tracking-[0.2em] uppercase"
            >
              <Link to="/moderation/tickets">The gate</Link>
            </DropdownMenuItem>
          </>
        )}

        {user.role === 'ADMIN' && (
          <DropdownMenuItem
            asChild
            className="font-display text-[0.68rem] tracking-[0.2em] uppercase"
          >
            <Link to="/admin">The keep</Link>
          </DropdownMenuItem>
        )}

        <DropdownMenuSeparator className="bg-canopy-700/70" />

        <DropdownMenuItem
          onSelect={() => {
            void onSignOut()
          }}
          className="text-oxblood-300 font-display text-[0.68rem] tracking-[0.2em] uppercase"
        >
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
