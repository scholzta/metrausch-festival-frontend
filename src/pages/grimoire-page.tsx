import { useTranslation } from 'react-i18next'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/layout/page-header'
import { useFestivalDays } from '@/hooks/use-festival-days.ts'
import { site } from '@/config/site'

const LAWS = [
  { titleKey: 'grimoire.laws.gate.title', bodyKey: 'grimoire.laws.gate.body' },
  {
    titleKey: 'grimoire.laws.quietHour.title',
    bodyKey: 'grimoire.laws.quietHour.body',
  },
  { titleKey: 'grimoire.laws.fire.title', bodyKey: 'grimoire.laws.fire.body' },
  { titleKey: 'grimoire.laws.wood.title', bodyKey: 'grimoire.laws.wood.body' },
  {
    titleKey: 'grimoire.laws.camera.title',
    bodyKey: 'grimoire.laws.camera.body',
  },
  {
    titleKey: 'grimoire.laws.return.title',
    bodyKey: 'grimoire.laws.return.body',
  },
]

export default function GrimoirePage() {
  const { t } = useTranslation()
  const festivalDays = useFestivalDays()

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <PageHeader
          eyebrow={t('grimoire.eyebrow')}
          title={t('grimoire.title')}
          note={t('grimoire.note', { city: site.location.city })}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {LAWS.map((law) => (
            <Card
              key={law.titleKey}
              className="border-canopy-700/70 bg-canopy-900/50 rounded-none"
            >
              <CardHeader>
                <CardTitle className="font-display text-moss-300 text-base tracking-[0.16em] uppercase">
                  {t(law.titleKey)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-vellum-300/70 text-sm leading-relaxed">
                  {t(law.bodyKey)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-8 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-moss-300 text-base tracking-[0.16em] uppercase">
              {t('grimoire.when')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {festivalDays.map((entry) => (
                <li
                  key={entry.day}
                  className="font-display flex items-baseline gap-3 text-sm tracking-[0.2em] uppercase"
                >
                  <span className="text-gold-400 w-28">{entry.day}</span>
                  <span className="text-vellum-400/70">{entry.date}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-4 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-moss-300 text-base tracking-[0.16em] uppercase">
              {t('grimoire.where')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-vellum-300/70 text-sm leading-relaxed">
              {t('grimoire.whereText', {
                name: site.name,
                city: site.location.city,
                country: site.location.country,
              })}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
