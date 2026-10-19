import { Button } from '@/components/ui/button'
import { OrnamentRule } from '@/components/layout/ornament-rule'
import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-32">
      <div className="bg-bark-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-overlay" />

      <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
        <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
          A wrong turning
        </span>
        <h1 className="text-gilded font-display mt-4 text-6xl tracking-[0.12em] uppercase">
          404
        </h1>
        <OrnamentRule className="text-moss-600/70 mt-8 h-4 w-64" />
        <p className="text-vellum-300/80 mt-8 text-lg leading-relaxed italic">
          There is no path here. The forest has grown over this one, and the
          lanterns have long since gone out.
        </p>
        <Button
          size="lg"
          asChild
          className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 hover:from-gold-200 hover:to-gold-600 mt-10 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.26em] uppercase"
        >
          <Link to="/">Back to the clearing</Link>
        </Button>
      </div>
    </section>
  )
}
