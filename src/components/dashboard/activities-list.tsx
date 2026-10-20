import { Pencil } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { resolveImageUrl } from '@/lib/api.ts'
import type { StaffActivity } from '@/lib/programme.ts'

interface ActivitiesListProps {
  activities: StaffActivity[]
  onEdit: (activity: StaffActivity) => void
  editingId: string | null
}

/** Everything else on the programme, with a button to change it. */
export function ActivitiesList({
  activities,
  onEdit,
  editingId,
}: ActivitiesListProps) {
  const { t } = useTranslation()

  if (activities.length === 0) {
    return (
      <p className="text-vellum-400/60 mt-4 text-sm italic">
        {t('dashboard.activities.empty')}
      </p>
    )
  }

  return (
    <ul className="mt-4 space-y-2">
      {activities.map((activity) => (
        <li
          key={activity.id}
          className={`border-canopy-700/70 bg-canopy-900/50 flex items-center gap-4 rounded-none border p-3 transition-colors ${
            editingId === activity.id ? 'border-moss-500/70' : ''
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
              {activity.category ?? t('dashboard.activities.uncategorised')}
              {activity._count?.timetableSlots
                ? ` · ${t('dashboard.activities.slotCount', {
                    count: activity._count.timetableSlots,
                  })}`
                : ''}
            </p>
          </div>

          <Button
            variant="ghost"
            onClick={() => onEdit(activity)}
            className="text-vellum-400/70 hover:text-gold-300 font-display shrink-0 rounded-none text-[0.62rem] tracking-[0.2em] uppercase"
          >
            <Pencil className="size-3.5" />
            {t('dashboard.activities.change')}
          </Button>
        </li>
      ))}
    </ul>
  )
}
