import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { useAuth } from '@/context/auth-context.tsx'
import { ApiError, translateApiMessage } from '@/lib/api.ts'

export default function RegisterPage() {
  const { t } = useTranslation()
  const { register } = useAuth()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

async function onSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  setError(null)
  setSuccess(null)
  setBusy(true)

  try {
    const result = await register({ fullName, email, password })
    setSuccess(result.message)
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
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-md">
        <div className="flex flex-col items-center text-center">
          <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
            {t('auth.theGate')}
          </span>
          <h1 className="font-display text-vellum-100 mt-3 text-4xl tracking-[0.16em] uppercase">
            {t('auth.makeAnAccount')}
          </h1>
          <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-56" />
        </div>

        {success ? (
  <div
    role="status"
    className="border-moss-600/40 bg-canopy-900/50 mt-10 space-y-4 border p-7 text-center"
  >
    <p className="text-vellum-100">{success}</p>
    <p className="text-vellum-400 text-sm">
      Check your inbox and follow the verification link to activate your account.
    </p>
    <Link
      to="/login"
      className="text-gold-400 underline-offset-4 hover:underline"
    >
      {t('auth.signIn')}
    </Link>
  </div>
) : (
        <form
          onSubmit={onSubmit}
          className="border-canopy-700/70 bg-canopy-900/50 mt-10 space-y-5 rounded-none border p-7"
        >
          <div className="space-y-2">
            <Label
              htmlFor="fullName"
              className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
            >
              {t('auth.name')}
            </Label>
            <Input
              id="fullName"
              autoComplete="name"
              required
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
              placeholder={t('auth.namePlaceholder')}
            />
          </div>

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
              onChange={(event) => setEmail(event.target.value)}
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
              autoComplete="new-password"
              required
              minLength={10}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
              placeholder={t('auth.passwordPlaceholder')}
            />
            <p className="text-vellum-400/50 text-xs">
              {t('auth.passwordHint')}
            </p>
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
            {busy ? t('auth.carving') : t('auth.createAccount')}
          </Button>

          <p className="text-vellum-400/70 text-center text-sm">
            {t('auth.alreadyHaveOne')}{' '}
            <Link
              to="/login"
              className="text-gold-400 underline-offset-4 hover:underline"
            >
              {t('auth.signIn')}
            </Link>
          </p>
        </form>
        )}
      </div>
    </section>
  )
}
