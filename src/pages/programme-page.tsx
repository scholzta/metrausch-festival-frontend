import { useState } from 'react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageHeader } from '@/components/layout/page-header'
import {
  ActivityForm,
  type ActivityFormValues,
} from '@/components/programme/activity-form'
import { BandForm, type BandFormValues } from '@/components/programme/band-form'
import { ProgrammeList } from '@/components/programme/programme-list'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError } from '@/lib/api.ts'
import {
  createActivity,
  createBand,
  updateActivity,
  updateBand,
  type StaffActivity,
  type StaffBand,
} from '@/lib/programme.ts'

export default function ProgrammePage() {
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const [editingBand, setEditingBand] = useState<BandFormValues | null>(null)
  const [editingBandId, setEditingBandId] = useState<string | null>(null)
  const [editingActivity, setEditingActivity] =
    useState<ActivityFormValues | null>(null)
  const [editingActivityId, setEditingActivityId] = useState<string | null>(
    null,
  )

  const bands = useApi<{ data: StaffBand[] }>('/staff/bands')
  const activities = useApi<{ data: StaffActivity[] }>('/staff/activities')

  async function run<T>(
    action: () => Promise<T>,
    message: (result: T) => string,
  ): Promise<boolean> {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const result = await action()
      setNotice(message(result))
      return true
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : 'That did not take hold. Try again.',
      )
      return false
    } finally {
      setBusy(false)
    }
  }

  function onEditBand(band: StaffBand) {
    setEditingBandId(band.id)
    setEditingBand({
      name: band.name,
      genre: band.genre,
      description: band.description ?? '',
      imageUrl: band.imageUrl ?? '',
      spotifyUrl: band.spotifyUrl ?? '',
      bandcampUrl: band.bandcampUrl ?? '',
      websiteUrl: band.websiteUrl ?? '',
    })
    setNotice(null)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function onEditActivity(activity: StaffActivity) {
    setEditingActivityId(activity.id)
    setEditingActivity({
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
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="The Programme"
          title="Add to the bill"
          note="Put an act on the line-up, add something to do, or change what is already there."
        />

        {notice && (
          <p
            role="status"
            className="border-moss-600/50 bg-moss-600/10 text-moss-300 mt-10 border px-4 py-3 text-sm"
          >
            {notice}
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 mt-10 border px-4 py-3 text-sm"
          >
            {error}
          </p>
        )}

        <Tabs defaultValue="band">
          <TabsList className="border-canopy-700/70 bg-canopy-900/60 mt-10 h-auto w-full rounded-none p-1">
            <TabsTrigger
              value="band"
              className="font-display flex-1 rounded-none text-[0.66rem] tracking-[0.2em] uppercase"
            >
              An act
            </TabsTrigger>
            <TabsTrigger
              value="activity"
              className="font-display flex-1 rounded-none text-[0.66rem] tracking-[0.2em] uppercase"
            >
              Something to do
            </TabsTrigger>
          </TabsList>

          <TabsContent value="band" className="mt-6">
            <BandForm
              busy={busy}
              editing={editingBand}
              onError={setError}
              onCancel={() => {
                setEditingBand(null)
                setEditingBandId(null)
              }}
              onSubmit={(values) =>
                run(
                  () =>
                    editingBandId
                      ? updateBand(editingBandId, {
                          name: values.name,
                          genre: values.genre,
                          description: values.description,
                          imageUrl: values.imageUrl,
                          spotifyUrl: values.spotifyUrl,
                          bandcampUrl: values.bandcampUrl,
                          websiteUrl: values.websiteUrl,
                        })
                      : createBand({
                          name: values.name,
                          genre: values.genre,
                          description: values.description || undefined,
                          imageUrl: values.imageUrl || undefined,
                          spotifyUrl: values.spotifyUrl || undefined,
                          bandcampUrl: values.bandcampUrl || undefined,
                          websiteUrl: values.websiteUrl || undefined,
                        }),
                  (band) =>
                    editingBandId
                      ? `${band.name} has been changed.`
                      : `${band.name} is on the bill as ${band.genre}.`,
                ).then((saved) => {
                  if (saved && editingBandId) {
                    setEditingBand(null)
                    setEditingBandId(null)
                  }
                  bands.reload()
                })
              }
            />
          </TabsContent>

          <TabsContent value="activity" className="mt-6">
            <ActivityForm
              busy={busy}
              editing={editingActivity}
              onError={setError}
              onCancel={() => {
                setEditingActivity(null)
                setEditingActivityId(null)
              }}
              onSubmit={(values) =>
                run(
                  () =>
                    editingActivityId
                      ? updateActivity(editingActivityId, {
                          title: values.title,
                          category: values.category,
                          description: values.description,
                          imageUrl: values.imageUrl,
                        })
                      : createActivity({
                          title: values.title,
                          category: values.category || undefined,
                          description: values.description || undefined,
                          imageUrl: values.imageUrl || undefined,
                        }),
                  (activity) =>
                    editingActivityId
                      ? `${activity.title} has been changed.`
                      : `${activity.title} has been added to the programme.`,
                ).then((saved) => {
                  if (saved && editingActivityId) {
                    setEditingActivity(null)
                    setEditingActivityId(null)
                  }
                  activities.reload()
                })
              }
            />
          </TabsContent>
        </Tabs>

        <ProgrammeList
          bands={bands.data?.data ?? []}
          activities={activities.data?.data ?? []}
          editingBandId={editingBandId}
          editingActivityId={editingActivityId}
          onEditBand={onEditBand}
          onEditActivity={onEditActivity}
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            variant="outline"
            className="border-moss-600/70 bg-canopy-900/50 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
          >
            <Link to="/moderation/schedule">Set a time and a place</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.62rem] tracking-[0.24em] uppercase"
          >
            <Link to="/lineup">See the line-up</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
