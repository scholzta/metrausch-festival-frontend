import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { LostAdventure } from '@/components/lost/lost-adventure'
import { OrnamentRule } from '@/components/layout/ornament-rule'

export default function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <section className="relative isolate overflow-hidden px-6 py-24 sm:py-28">
      <div className="bg-bark-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-overlay" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
          {t('notFound.eyebrow')}
        </span>
        <h1 className="text-gilded font-display mt-4 text-6xl tracking-[0.12em] uppercase">
          404
        </h1>
        <OrnamentRule className="text-moss-600/70 mt-8 h-4 w-64" />
        <p className="text-vellum-300/80 mt-8 max-w-xl text-lg leading-relaxed italic">
          {t('notFound.text')}
        </p>
      </div>

      <div className="relative mx-auto mt-14 max-w-3xl">
        <LostAdventure />
      </div>

      <div className="relative mt-12 flex justify-center">
        <Button
          size="lg"
          asChild
          className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 hover:from-gold-200 hover:to-gold-600 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.26em] uppercase"
        >
          <Link to="/">{t('notFound.back')}</Link>
        </Button>
      </div>
    </section>
  )
}
