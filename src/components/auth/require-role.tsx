import { Navigate, useLocation } from 'react-router'
import type { ReactNode } from 'react'

import { useAuth } from '@/context/auth-context.tsx'
import type { Role } from '@/lib/auth.ts'
import { Skeleton } from '@/components/ui/skeleton'

/**
 * Guards a page behind a session, and optionally behind a role.
 *
 * While the session is being restored nothing is shown, so a signed-in
 * visitor never sees a flash of the sign-in page.
 */
export function RequireRole({
  roles,
  children,
}: {
  roles?: Role[]
  children: ReactNode
}) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-6 px-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-4 w-80" />
        <Skeleton className="h-32 w-full" />
      </div>
    )
  }

  if (!user) {
    // Remember where they were going, so they can be sent back afterwards.
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/account" replace />
  }

  return <>{children}</>
}
