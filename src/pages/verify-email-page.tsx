
import { useEffect, useState, useRef } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { ApiError, translateApiMessage } from '@/lib/api.ts'
import { verifyEmail } from '@/lib/auth.ts'

export default function VerifyEmailPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')

  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(true)

  const verificationStarted = useRef(false)

useEffect(() => {
  if (verificationStarted.current) return
  verificationStarted.current = true

  async function verify() {
    if (!token) {
      setError('The verification link is missing its token.')
      setBusy(false)
      return
    }

    try {
      const result = await verifyEmail(token)
      setMessage(result)
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? translateApiMessage(caught.message, t)
          : 'Email verification failed. Please try again.',
      )
    } finally {
      setBusy(false)
    }
  }

  void verify()
}, [token, t])

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-md">
        <div className="flex flex-col items-center text-center">
          <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
            {t('auth.theGate')}
          </span>
          <h1 className="font-display text-vellum-100 mt-3 text-4xl tracking-[0.16em] uppercase">
            Verify email
          </h1>
          <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-56" />
        </div>

        <div className="border-canopy-700/70 bg-canopy-900/50 mt-10 space-y-5 border p-7 text-center">
          {busy && (
            <p className="text-vellum-300">Verifying your email address…</p>
          )}

          {message && (
            <>
              <p className="text-vellum-100">{message}</p>
              <Button asChild className="w-full">
                <Link to="/login">{t('auth.signIn')}</Link>
              </Button>
            </>
          )}

          {error && (
            <>
              <p role="alert" className="text-oxblood-300">
                {error}
              </p>
              <Link
                to="/login"
                className="text-gold-400 underline-offset-4 hover:underline"
              >
                {t('auth.signIn')}
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

