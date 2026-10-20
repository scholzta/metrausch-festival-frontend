import { useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ImagePicker } from '@/components/auth/image-picker'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError, resolveImageUrl } from '@/lib/api.ts'
import {
  createMerch,
  formatPrice,
  updateMerch,
  type MerchItemWithCounts,
} from '@/lib/merch.ts'

const fieldClass =
  'border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none'

const labelClass =
  'font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase'

export default function MerchAdminPage() {
  const merch = useApi<{ data: MerchItemWithCounts[] }>('/staff/merch')
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const items = merch.data?.data ?? []

  async function onCreate(input: {
    name: string
    description?: string
    priceCents: number
    imageUrl?: string
    availableSizes: string[]
    availableColors: string[]
    isActive: boolean
  }) {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const created = await createMerch(input)
      setNotice(`${created.name} is on the stall.`)
      merch.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That did not take hold.',
      )
    } finally {
      setBusy(false)
    }
  }

  async function onToggle(item: MerchItemWithCounts) {
    setError(null)

    try {
      await updateMerch(item.id, { isActive: !item.isActive })
      merch.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That did not take hold.',
      )
    }
  }

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="The Merchant's Stall"
          title="Add to the stall"
          note="Put out a new ware, and take down the ones that are gone."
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

        <NewMerchForm busy={busy} onError={setError} onSubmit={onCreate} />

        {/* ── What is on the stall ────────────────────────────────── */}
        <h2 className="font-display text-vellum-100 mt-16 text-2xl tracking-[0.14em] uppercase">
          On the stall
        </h2>

        {merch.loading && (
          <div className="mt-6 space-y-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="border-canopy-700/70 bg-canopy-900/50 h-24 rounded-none border"
              />
            ))}
          </div>
        )}

        {!merch.loading && items.length === 0 && (
          <p className="text-vellum-400/60 mt-6 text-sm italic">
            Nothing on the stall yet.
          </p>
        )}

        <ul className="mt-6 space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="border-canopy-700/70 bg-canopy-900/50 flex items-center gap-4 rounded-none border p-4"
            >
              <div className="bg-canopy-950/70 border-canopy-700/70 flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-none border">
                {item.imageUrl ? (
                  <img
                    src={resolveImageUrl(item.imageUrl) ?? undefined}
                    alt=""
                    className="size-full object-cover"
                  />
                ) : (
                  <span className="text-vellum-400/30 text-xs">—</span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                  {item.name}
                </p>
                <p className="text-vellum-400/60 mt-1 text-xs">
                  {formatPrice(item.priceCents)}
                  {item.availableSizes.length > 0 &&
                    ` · ${item.availableSizes.join('/')}`}
                  {item.availableColors.length > 0 &&
                    ` · ${item.availableColors.join('/')}`}
                </p>
              </div>

              <Badge
                variant="outline"
                className={`font-display shrink-0 rounded-none text-[0.58rem] tracking-[0.2em] uppercase ${
                  item.isActive
                    ? 'border-moss-600/50 text-moss-300'
                    : 'border-canopy-600/50 text-vellum-400/60'
                }`}
              >
                {item.isActive ? 'On sale' : 'Taken down'}
              </Badge>

              <Button
                variant="ghost"
                onClick={() => onToggle(item)}
                className="text-vellum-400/70 hover:text-gold-300 font-display shrink-0 rounded-none text-[0.62rem] tracking-[0.2em] uppercase"
              >
                {item.isActive ? 'Take down' : 'Put up'}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function NewMerchForm({
  busy,
  onError,
  onSubmit,
}: {
  busy: boolean
  onError: (message: string) => void
  onSubmit: (input: {
    name: string
    description?: string
    priceCents: number
    imageUrl?: string
    availableSizes: string[]
    availableColors: string[]
    isActive: boolean
  }) => void
}) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    sizes: '',
    colors: '',
    isActive: true,
  })

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

  const splitOptions = (value: string) =>
    value
      .split(',')
      .map((option) => option.trim())
      .filter(Boolean)

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 mt-10 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          A new ware
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          A name and a price. Sizes and colours are only if the thing has them.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            const price = Number(form.price.replace(',', '.'))
            onSubmit({
              name: form.name,
              description: form.description || undefined,
              priceCents: Math.round(price * 100),
              imageUrl: form.imageUrl || undefined,
              availableSizes: splitOptions(form.sizes),
              availableColors: splitOptions(form.colors),
              isActive: form.isActive,
            })
          }}
          className="space-y-5"
        >
          <ImagePicker
            id="merch-image"
            value={form.imageUrl}
            onChange={(imageUrl) => set('imageUrl', imageUrl)}
            onError={onError}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="merch-name" className={labelClass}>
                Name
              </Label>
              <Input
                id="merch-name"
                required
                maxLength={120}
                value={form.name}
                onChange={(event) => set('name', event.target.value)}
                className={fieldClass}
                placeholder="Forest Hoodie"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="merch-price" className={labelClass}>
                Price in euros
              </Label>
              <Input
                id="merch-price"
                required
                inputMode="decimal"
                value={form.price}
                onChange={(event) => set('price', event.target.value)}
                className={fieldClass}
                placeholder="75.00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="merch-description" className={labelClass}>
              Description
            </Label>
            <Textarea
              id="merch-description"
              rows={3}
              maxLength={2000}
              value={form.description}
              onChange={(event) => set('description', event.target.value)}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 rounded-none"
              placeholder="What it is, and why it is worth having."
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="merch-sizes" className={labelClass}>
                Sizes
              </Label>
              <Input
                id="merch-sizes"
                value={form.sizes}
                onChange={(event) => set('sizes', event.target.value)}
                className={fieldClass}
                placeholder="S, M, L, XL"
              />
              <p className="text-vellum-400/50 text-xs">
                Separate them with commas. Leave empty if it is one size.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="merch-colors" className={labelClass}>
                Colours
              </Label>
              <Input
                id="merch-colors"
                value={form.colors}
                onChange={(event) => set('colors', event.target.value)}
                className={fieldClass}
                placeholder="Moss, Oxblood, Charcoal"
              />
              <p className="text-vellum-400/50 text-xs">
                Separate them with commas. Leave empty if it is one colour.
              </p>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => set('isActive', event.target.checked)}
              className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
            />
            <span className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase">
              Put it on sale straight away
            </span>
          </label>

          <Button
            type="submit"
            disabled={busy}
            className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
            size="lg"
          >
            {busy ? 'Writing…' : 'Put it on the stall'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
