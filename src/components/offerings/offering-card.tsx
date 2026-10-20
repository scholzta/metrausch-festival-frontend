import { useTranslation } from 'react-i18next'

import { Card, CardContent } from '@/components/ui/card'
import type { Offering } from '@/config/offerings.ts'
import { OfferingSymbol } from './offering-symbol'

export function OfferingCard({ offering }: { offering: Offering }) {
  const { t } = useTranslation()

  return (
    <Card className="group border-canopy-700/70 bg-canopy-900/50 hover:border-gold-700/60 relative overflow-hidden rounded-none text-center transition-colors duration-300">
      <span className="via-gold-500/60 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <CardContent className="pt-7">
        <span className="border-gold-700/50 bg-canopy-950/70 text-gold-400 group-hover:border-gold-500/80 group-hover:text-gold-200 mx-auto flex size-16 items-center justify-center rounded-full border shadow-[0_0_20px_rgba(212,175,55,0.12)] transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]">
          <OfferingSymbol name={offering.symbol} className="size-9" />
        </span>

        <h3 className="font-display text-vellum-100 mt-6 text-base tracking-[0.14em] uppercase">
          {t(offering.titleKey)}
        </h3>

        <p className="text-vellum-300/70 mt-2.5 text-sm leading-relaxed">
          {t(offering.descriptionKey)}
        </p>
      </CardContent>
    </Card>
  )
}
