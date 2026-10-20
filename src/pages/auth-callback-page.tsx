import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router'

import { Button } from '@/components/ui/button'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { useAuth } from '@/context/auth-context.tsx'

/**
 * Where the browser lands after a Google sign-in. The token arrives in the
 * query string, is stored, and the token is then swapped for the session.
 */
export default function AuthCallbackPage() {
  const { t } = useTranslation()
  const [params] = useSearchParams()
  const { adoptToken } = useAuth()
  const navigate = useNavigate()
  const [adoptError, setAdoptError] = useState<string | null>(null)
  const started = useRef(false)

  const token = params.get('token')
  const failure = params.get('error')

  useEffect(() => {
    // React runs effects twice in development; only the first one counts.
    if (started.current) return
    started.current = true

    if (!token) return

    adoptToken(token)
      .then(() => navigate('/account', { replace: true }))
      .catch(() => {
        setAdoptError(t('auth.tokenNotAccepted'))
      })
  }, [token, adoptToken, navigate, t])

  const error =
    adoptError ??
    (failure
      ? t('auth.googleDidNotGoThrough')
      : token
        ? null
        : t('auth.googleSentNoToken'))

  return (
    <section className="px-6 py-24">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        {error ? (
          <>
            <h1 className="font-display text-oxblood-300 text-3xl tracking-[0.14em] uppercase">
              {t('auth.gateStayedShut')}
            </h1>
            <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-56" />
            <p className="text-vellum-300/80 mt-6">{error}</p>
            <Button asChild className="mt-8">
              <a href="/login">{t('auth.backToSigningIn')}</a>
            </Button>
          </>
        ) : (
          <>
            <h1 className="font-display text-vellum-100 text-3xl tracking-[0.14em] uppercase">
              {t('auth.openingTheGate')}
            </h1>
            <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-56" />
            <p className="text-vellum-400/70 mt-6 text-sm italic">
              {t('auth.oneMoment')}
            </p>
          </>
        )}
      </div>
    </section>
  )
}
