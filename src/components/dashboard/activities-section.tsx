import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import {
  createActivity,
  updateActivity,
  type StaffActivity,
} from '@/lib/programme.ts'
import { ActivitiesList } from './activities-list'
import { ActivityForm, type ActivityFormValues } from './activity-form'

export function ActivitiesSection() {
  const { t } = useTranslation()
  const activities = useApi<{ data: StaffActivity[] }>('/staff/activities')
  const [editing, setEditing] = useState<ActivityFormValues | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const items = activities.data?.data ?? []

  async function onSubmit(values: ActivityFormValues) {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const activity = editingId
        ? await updateActivity(editingId, {
            title: values.title,
            category: values.category,
            description: values.description,
            imageUrl: values.imageUrl,
          })
        : await createActivity({
            title: values.title,
            category: values.category || undefined,
            description: values.description || undefined,
            imageUrl: values.imageUrl || undefined,
          })

      setNotice(
        editingId
          ? t('dashboard.activities.changed', { name: activity.title })
          : t('dashboard.activities.added', { name: activity.title }),
      )
      setEditing(null)
      setEditingId(null)
      activities.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : t('dashboard.activities.error'),
      )
    } finally {
      setBusy(false)
    }
  }

  function onEdit(activity: StaffActivity) {
    setEditingId(activity.id)
    setEditing({
      title: activity.title,
      category: activity.category ?? '',
      description: activity.description ?? '',
      imageUrl: activity.imageUrl ?? '',
    })
    setNotice(null)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PageHeader
        eyebrow={t('dashboard.activities.eyebrow')}
        title={t('dashboard.activities.title')}
        note={t('dashboard.activities.note')}
      />

      {notice && (
        <p
          role="status"
          className="border-moss-600/50 bg-moss-600/10 text-moss-300 mt-8 border px-4 py-3 text-sm"
        >
          {notice}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 mt-8 border px-4 py-3 text-sm"
        >
          {error}
        </p>
      )}

      <ActivityForm
        busy={busy}
        editing={editing}
        onError={setError}
        onCancel={() => {
          setEditing(null)
          setEditingId(null)
        }}
        onSubmit={onSubmit}
      />

      <div className="mt-10">
        <h2 className="font-display text-vellum-100 text-xl tracking-[0.14em] uppercase">
          {t('dashboard.activities.listHeading')}
        </h2>
        <ActivitiesList
          activities={items}
          editingId={editingId}
          onEdit={onEdit}
        />
      </div>
    </>
  )
}
