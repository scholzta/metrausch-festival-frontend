import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import { translationsByField, translationsForField } from '@/lib/localised.ts'
import { createBand, updateBand, type StaffBand } from '@/lib/programme.ts'
import { BandsList } from './bands-list'
import { BandForm, type BandFormValues } from './band-form'

export function BandsSection() {
  const { t } = useTranslation()
  const bands = useApi<{ data: StaffBand[] }>('/staff/bands')
  const [editing, setEditing] = useState<BandFormValues | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const items = bands.data?.data ?? []

  async function onSubmit(values: BandFormValues) {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const band = editingId
        ? await updateBand(editingId, {
            name: values.name,
            genre: values.genre,
            description: values.description,
            translations: translationsForField(
              values.descriptionByLanguage,
              'description',
            ),
            imageUrl: values.imageUrl,
            spotifyUrl: values.spotifyUrl,
            bandcampUrl: values.bandcampUrl,
            websiteUrl: values.websiteUrl,
          })
        : await createBand({
            name: values.name,
            genre: values.genre,
            description: values.description || undefined,
            translations: translationsForField(
              values.descriptionByLanguage,
              'description',
            ),
            imageUrl: values.imageUrl || undefined,
            spotifyUrl: values.spotifyUrl || undefined,
            bandcampUrl: values.bandcampUrl || undefined,
            websiteUrl: values.websiteUrl || undefined,
          })

      setNotice(
        editingId
          ? t('dashboard.bands.changed', { name: band.name })
          : t('dashboard.bands.added', {
              name: band.name,
              genre: band.genre,
            }),
      )
      setEditing(null)
      setEditingId(null)
      bands.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : t('dashboard.bands.error'),
      )
    } finally {
      setBusy(false)
    }
  }

  function onEdit(band: StaffBand) {
    setEditingId(band.id)
    setEditing({
      name: band.name,
      genre: band.genre,
      description: band.description ?? '',
      descriptionByLanguage: translationsByField(
        band.translations,
        'description',
      ),
      imageUrl: band.imageUrl ?? '',
      spotifyUrl: band.spotifyUrl ?? '',
      bandcampUrl: band.bandcampUrl ?? '',
      websiteUrl: band.websiteUrl ?? '',
    })
    setNotice(null)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PageHeader
        eyebrow={t('dashboard.bands.eyebrow')}
        title={t('dashboard.bands.title')}
        note={t('dashboard.bands.note')}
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

      <BandForm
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
          {t('dashboard.bands.listHeading')}
        </h2>
        <BandsList bands={items} editingId={editingId} onEdit={onEdit} />
      </div>
    </>
  )
}
