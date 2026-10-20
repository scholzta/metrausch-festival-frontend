import { Pencil } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { resolveImageUrl } from '@/lib/api.ts'
import type { StaffActivity, StaffBand } from '@/lib/programme.ts'

interface ProgrammeListProps {
  bands: StaffBand[]
  activities: StaffActivity[]
  onEditBand: (band: StaffBand) => void
  onEditActivity: (activity: StaffActivity) => void
  editingBandId: string | null
  editingActivityId: string | null
}

/** Everything already on the programme, with a button to change it. */
export function ProgrammeList({
  bands,
  activities,
  onEditBand,
  onEditActivity,
  editingBandId,
  editingActivityId,
}: ProgrammeListProps) {
  return (
    <div className="mt-14 space-y-10">
      <section>
        <h2 className="font-display text-vellum-100 text-2xl tracking-[0.14em] uppercase">
          The acts
        </h2>

        {bands.length === 0 ? (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            Nobody is on the bill yet.
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {bands.map((band) => (
              <li
                key={band.id}
                className={`border-canopy-700/70 bg-canopy-900/50 flex items-center gap-4 rounded-none border p-3 transition-colors ${
                  editingBandId === band.id ? 'border-moss-500/70' : ''
                }`}
              >
                <div className="bg-canopy-950/70 border-canopy-700/70 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-none border">
                  {band.imageUrl ? (
                    <img
                      src={resolveImageUrl(band.imageUrl) ?? undefined}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : (
                    <span className="text-vellum-400/30 text-xs">—</span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                    {band.name}
                  </p>
                  <p className="text-vellum-400/60 mt-0.5 text-xs">
                    {band.genre}
                    {band._count.timetableSlots > 0 &&
                      ` · ${band._count.timetableSlots} ${band._count.timetableSlots === 1 ? 'slot' : 'slots'}`}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  onClick={() => onEditBand(band)}
                  className="text-vellum-400/70 hover:text-gold-300 font-display shrink-0 rounded-none text-[0.62rem] tracking-[0.2em] uppercase"
                >
                  <Pencil className="size-3.5" />
                  Change
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="font-display text-vellum-100 text-2xl tracking-[0.14em] uppercase">
          The programme
        </h2>

        {activities.length === 0 ? (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            Nothing else is on the programme yet.
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {activities.map((activity) => (
              <li
                key={activity.id}
                className={`border-canopy-700/70 bg-canopy-900/50 flex items-center gap-4 rounded-none border p-3 transition-colors ${
                  editingActivityId === activity.id ? 'border-moss-500/70' : ''
                }`}
              >
                <div className="bg-canopy-950/70 border-canopy-700/70 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-none border">
                  {activity.imageUrl ? (
                    <img
                      src={resolveImageUrl(activity.imageUrl) ?? undefined}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : (
                    <span className="text-vellum-400/30 text-xs">—</span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                    {activity.title}
                  </p>
                  <p className="text-vellum-400/60 mt-0.5 text-xs">
                    {activity.category ?? 'Uncategorised'}
                    {activity._count.timetableSlots > 0 &&
                      ` · ${activity._count.timetableSlots} ${activity._count.timetableSlots === 1 ? 'slot' : 'slots'}`}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  onClick={() => onEditActivity(activity)}
                  className="text-vellum-400/70 hover:text-gold-300 font-display shrink-0 rounded-none text-[0.62rem] tracking-[0.2em] uppercase"
                >
                  <Pencil className="size-3.5" />
                  Change
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
