import { useTranslation } from 'react-i18next'

import { PageHeader } from '@/components/layout/page-header'
import { useAuth } from '@/context/auth-context.tsx'

export default function SettingsPage() {
  const { t } = useTranslation()
  const { user } = useAuth()

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow={t('settings.eyebrow')}
          title={t('settings.title')}
          note={t('settings.note')}
        />

        <p className="text-vellum-400/70 mt-10 text-center text-sm italic">
          {user
            ? t('settings.signedInAs', { email: user.email })
            : t('settings.notSignedIn')}{' '}
          {t('settings.filledInLater')}
        </p>
      </div>
    </section>
  )
}
