import { PageHeader } from '@/components/layout/page-header'
import { useAuth } from '@/context/auth-context.tsx'

export default function SettingsPage() {
  const { user } = useAuth()

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="Your Account"
          title="Settings"
          note="There is nothing here yet."
        />

        <p className="text-vellum-400/70 mt-10 text-center text-sm italic">
          {user ? `Signed in as ${user.email}.` : 'You are not signed in.'} The
          settings will be filled in later.
        </p>
      </div>
    </section>
  )
}
