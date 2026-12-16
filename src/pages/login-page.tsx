import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { useAuth } from '@/context/auth-context.tsx'
import { ApiError, translateApiMessage } from '@/lib/api.ts'
import { googleSignInUrl, resendVerificationEmail } from '@/lib/auth.ts'

export default function LoginPage() {
  const { t } = useTranslation()
  const { login, googleEnabled, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [resendMessage, setResendMessage] = useState<string | null>(null)
const [resendError, setResendError] = useState<string | null>(null)
const [resending, setResending] = useState(false)

  const from = (location.state as { from?: string } | null)?.from ?? '/account'

  if (user) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <p className="text-vellum-300/80 italic">
          {t('auth.alreadySignedIn', { email: user.email })}
        </p>
        <Button asChild className="mt-6">
          <Link to={from}>{t('auth.goOn')}</Link>
        </Button>
      </div>
    )
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setBusy(true)

    try {
      await login({ email, password })
      navigate(from, { replace: true })
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? translateApiMessage(caught.message, t)
          : t('auth.gateWouldNotOpen'),
      )
    } finally {
      setBusy(false)
    }
  }

  async function onResendVerification() {
  setResendMessage(null)
  setResendError(null)
  setResending(true)

  try {
    const message = await resendVerificationEmail(email)
    setResendMessage(message)
  } catch (caught) {
    setResendError(
      caught instanceof ApiError
        ? translateApiMessage(caught.message, t)
        : 'Could not send the verification email. Please try again.',
    )
  } finally {
    setResending(false)
  }
}

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-md">
        <div className="flex flex-col items-center text-center">
          <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
            {t('auth.theGate')}
          </span>
          <h1 className="font-display text-vellum-100 mt-3 text-4xl tracking-[0.16em] uppercase">
            {t('auth.signIn')}
          </h1>
          <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-56" />
        </div>

        <form
          onSubmit={onSubmit}
          className="border-canopy-700/70 bg-canopy-900/50 mt-10 space-y-5 rounded-none border p-7"
        >
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
            >
              {t('auth.email')}
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => {
              setEmail(event.target.value)
              setResendMessage(null)
                setResendError(null)
              }}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
            >
              {t('auth.password')}
            </Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
              placeholder="••••••••••"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 border px-3 py-2 text-sm"
            >
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={busy}
            className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
            size="lg"
          >
            {busy ? t('auth.opening') : t('auth.enterTheWood')}
          </Button>

          {googleEnabled && (
            <>
              <div className="flex items-center gap-3">
                <span className="bg-canopy-700/70 h-px flex-1" />
                <span className="text-vellum-400/50 text-[0.6rem] tracking-[0.24em] uppercase">
                  {t('auth.or')}
                </span>
                <span className="bg-canopy-700/70 h-px flex-1" />
              </div>

              <Button
                type="button"
                variant="outline"
                asChild
                className="border-canopy-700/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 w-full rounded-none text-[0.7rem] tracking-[0.24em] uppercase"
                size="lg"
              >
                <a href={googleSignInUrl()}>{t('auth.continueWithGoogle')}</a>
              </Button>
            </>
          )}

          <p className="text-vellum-400/70 text-center text-sm">
            {t('auth.noAccountYet')}{' '}
            <Link
              to="/register"
              className="text-gold-400 underline-offset-4 hover:underline"
            >
              {t('auth.makeOne')}
            </Link>
          </p>
        </form>
        <div className="mt-5 space-y-3 text-center">
  <button
    type="button"
    onClick={onResendVerification}
    disabled={resending || !email.trim()}
    className="text-gold-400 text-sm underline-offset-4 hover:underline disabled:opacity-40"
  >
    {resending ? 'Sending…' : 'Didn’t receive your verification email? Resend it'}
  </button>

  {resendMessage && (
    <p role="status" className="text-vellum-300 text-sm">
      {resendMessage}
    </p>
  )}

  {resendError && (
    <p role="alert" className="text-oxblood-300 text-sm">
      {resendError}
    </p>
  )}
</div>
      </div>
    </section>
  )
}
