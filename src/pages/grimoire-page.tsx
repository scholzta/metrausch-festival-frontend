import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/layout/page-header'
import { festivalDays, site } from '@/config/site'

const LAWS = [
  {
    title: 'The Gate',
    body: 'Doors open at noon on the first day. Bring the ticket that bears your sigil — a phone screen is fine, a printed one is finer.',
  },
  {
    title: 'The Quiet Hour',
    body: 'Between midnight and one there is a pause in the sound, so the neighbours of the wood can sleep. Use it.',
  },
  {
    title: 'The Fire',
    body: 'Open fires belong at the campground only, and never after three in the morning. The rangers will remind you.',
  },
  {
    title: 'The Wood',
    body: 'The trees are older than the festival. Stay on the marked paths, take your litter with you, and leave no trace.',
  },
  {
    title: 'The Camera',
    body: 'Photograph freely, but not the faces of those in the crowd without asking. The people matter more than the memory.',
  },
  {
    title: 'The Return',
    body: 'Leave when you leave. The shuttle runs to the station every half hour from four in the morning.',
  },
]

export default function GrimoirePage() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <PageHeader
          eyebrow="Laws & Lesser Curiosities"
          title="Grimoire"
          note={`Everything you need to know before setting out for ${site.location.city}.`}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {LAWS.map((law) => (
            <Card
              key={law.title}
              className="border-canopy-700/70 bg-canopy-900/50 rounded-none"
            >
              <CardHeader>
                <CardTitle className="font-display text-moss-300 text-base tracking-[0.16em] uppercase">
                  {law.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-vellum-300/70 text-sm leading-relaxed">
                  {law.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-canopy-700/70 bg-canopy-900/50 mt-8 rounded-none">
          <CardHeader>
            <CardTitle className="font-display text-moss-300 text-base tracking-[0.16em] uppercase">
              When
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
              Where
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-vellum-300/70 text-sm leading-relaxed">
              {site.name} is held in the woods near {site.location.city},{' '}
              {site.location.country}. The gates are marked from the road;
              follow the lanterns if you lose the way.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
