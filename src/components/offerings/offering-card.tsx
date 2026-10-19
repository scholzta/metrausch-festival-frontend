import { Card, CardContent } from '@/components/ui/card'
import type { Offering } from '@/config/offerings.ts'
import { OfferingSymbol } from './offering-symbol'

export function OfferingCard({ offering }: { offering: Offering }) {
  return (
    <Card className="group border-canopy-700/70 bg-canopy-900/50 hover:border-moss-500/70 relative overflow-hidden rounded-none transition-colors duration-300">
      <span className="via-moss-400/70 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <CardContent className="pt-6">
        <span className="border-moss-600/50 bg-canopy-950/60 text-moss-300 group-hover:border-gold-600/60 group-hover:text-gold-300 flex size-12 items-center justify-center rounded-full border transition-colors duration-300">
          <OfferingSymbol name={offering.symbol} className="size-6" />
        </span>

        <h3 className="font-display text-vellum-100 mt-5 text-base tracking-[0.14em] uppercase">
          {offering.title}
        </h3>

        <p className="text-vellum-300/70 mt-2.5 text-sm leading-relaxed">
          {offering.description}
        </p>
      </CardContent>
    </Card>
  )
}
