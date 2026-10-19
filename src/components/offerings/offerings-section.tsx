import { OrnamentRule } from '@/components/layout/ornament-rule'
import { offerings } from '@/config/offerings.ts'
import { OfferingCard } from './offering-card'

export function OfferingsSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
            Beyond the Sound
          </span>
          <h2 className="font-display text-vellum-100 mt-3 text-4xl tracking-[0.16em] uppercase sm:text-5xl">
            In the Wood
          </h2>
          <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-64" />
          <p className="text-vellum-400/70 mt-5 max-w-lg text-sm italic">
            Eight reasons to leave the main stage for a while.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((offering) => (
            <OfferingCard key={offering.title} offering={offering} />
          ))}
        </div>
      </div>
    </section>
  )
}
