import { useState } from 'react'
import { Pencil } from 'lucide-react'
import { useTranslation } from 'react-i18next'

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
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { ApiError, resolveImageUrl } from '@/lib/api.ts'
import { localeFor } from '@/lib/locale.ts'
import { translationsByField, translationsForField } from '@/lib/localised.ts'
import { baseLanguage } from '@/i18n/languages.ts'
import { TranslatedTextarea } from './translated-text'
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

export function MerchandiseSection() {
  const { t, i18n } = useTranslation()
  const merch = useApi<{ data: MerchItemWithCounts[] }>('/staff/merch')
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const items = merch.data?.data ?? []
  const editing = items.find((item) => item.id === editingId) ?? null

  async function onCreate(input: {
    name: string
    description?: string
    translations?: Record<string, Record<string, string>>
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
      const item = editingId
        ? await updateMerch(editingId, input)
        : await createMerch(input)

      setNotice(
        editingId
          ? t('dashboard.merchandise.changed', { name: item.name })
          : t('dashboard.merchandise.added', { name: item.name }),
      )
      setEditingId(null)
      merch.reload()
    } catch (caught) {
      setError(
        caught instanceof ApiError
          ? caught.reason
          : t('dashboard.merchandise.error'),
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow={t('dashboard.merchandise.eyebrow')}
        title={t('dashboard.merchandise.title')}
        note={t('dashboard.merchandise.note')}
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

      <NewMerchForm
        busy={busy}
        editing={editing}
        onCancel={() => setEditingId(null)}
        onSubmit={onCreate}
      />

      <div className="mt-10">
        <h2 className="font-display text-vellum-100 text-xl tracking-[0.14em] uppercase">
          {t('dashboard.merchandise.listHeading')}
        </h2>

        {merch.loading && (
          <div className="mt-4 space-y-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="border-canopy-700/70 bg-canopy-900/50 h-24 rounded-none border"
              />
            ))}
          </div>
        )}

        {!merch.loading && items.length === 0 && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            {t('dashboard.merchandise.empty')}
          </p>
        )}

        <ul className="mt-4 space-y-3">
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
                  {formatPrice(item.priceCents, localeFor(i18n.language))}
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
                {item.isActive
                  ? t('dashboard.merchandise.onSale')
                  : t('dashboard.merchandise.takenDown')}
              </Badge>

              <Button
                variant="ghost"
                onClick={() => {
                  setEditingId(item.id)
                  setNotice(null)
                  setError(null)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="text-vellum-400/70 hover:text-gold-300 font-display shrink-0 rounded-none text-[0.62rem] tracking-[0.2em] uppercase"
              >
                <Pencil className="size-3.5" />
                {t('dashboard.merchandise.change')}
              </Button>

              <Button
                variant="ghost"
                onClick={() =>
                  updateMerch(item.id, { isActive: !item.isActive })
                    .then(() => merch.reload())
                    .catch((caught) =>
                      setError(
                        caught instanceof ApiError
                          ? caught.reason
                          : t('dashboard.merchandise.error'),
                      ),
                    )
                }
                className="text-vellum-400/70 hover:text-gold-300 font-display shrink-0 rounded-none text-[0.62rem] tracking-[0.2em] uppercase"
              >
                {item.isActive
                  ? t('dashboard.merchandise.takeDown')
                  : t('dashboard.merchandise.putUp')}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

function NewMerchForm({
  busy,
  editing,
  onCancel,
  onSubmit,
}: {
  busy: boolean
  editing: MerchItemWithCounts | null
  onCancel: () => void
  onSubmit: (input: {
    name: string
    description?: string
    translations?: Record<string, Record<string, string>>
    priceCents: number
    imageUrl?: string
    availableSizes: string[]
    availableColors: string[]
    isActive: boolean
  }) => void
}) {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [descriptionByLanguage, setDescriptionByLanguage] = useState<
    Record<string, string>
  >({})
  const [language, setLanguage] = useState(baseLanguage)
  const [price, setPrice] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [sizes, setSizes] = useState('')
  const [colors, setColors] = useState('')
  const [lastEditing, setLastEditing] = useState(editing)

  if (editing !== lastEditing) {
    setLastEditing(editing)
    setName(editing?.name ?? '')
    setDescription(editing?.description ?? '')
    setDescriptionByLanguage(
      translationsByField(editing?.translations, 'description'),
    )
    setPrice(
      editing ? (editing.priceCents / 100).toFixed(2).replace('.', ',') : '',
    )
    setImageUrl(editing?.imageUrl ?? '')
    setSizes(editing?.availableSizes.join(', ') ?? '')
    setColors(editing?.availableColors.join(', ') ?? '')
  }

  const splitOptions = (value: string) =>
    value
      .split(',')
      .map((option) => option.trim())
      .filter(Boolean)

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 mt-8 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          {editing
            ? t('dashboard.merchandise.form.editTitle')
            : t('dashboard.merchandise.form.newTitle')}
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          {t('dashboard.merchandise.form.note')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit({
              name,
              description: description || undefined,
              translations: translationsForField(
                descriptionByLanguage,
                'description',
              ),
              priceCents: Math.round(Number(price.replace(',', '.')) * 100),
              imageUrl: imageUrl || undefined,
              availableSizes: splitOptions(sizes),
              availableColors: splitOptions(colors),
              isActive: editing?.isActive ?? true,
            })
          }}
          className="space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="merch-name" className={labelClass}>
                {t('dashboard.merchandise.form.nameLabel')}
              </Label>
              <Input
                id="merch-name"
                required
                maxLength={120}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.merchandise.form.namePlaceholder')}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="merch-price" className={labelClass}>
                {t('dashboard.merchandise.form.priceLabel')}
              </Label>
              <Input
                id="merch-price"
                required
                inputMode="decimal"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.merchandise.form.pricePlaceholder')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="merch-image" className={labelClass}>
              {t('dashboard.merchandise.form.pictureLabel')}
            </Label>
            <Input
              id="merch-image"
              type="url"
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
              className={fieldClass}
              placeholder={t('dashboard.merchandise.form.picturePlaceholder')}
            />
          </div>

          <TranslatedTextarea
            id="merch-description"
            label={t('dashboard.merchandise.form.descriptionLabel')}
            value={description}
            translations={descriptionByLanguage}
            language={language}
            onLanguageChange={setLanguage}
            onChange={(next) => {
              if (language === baseLanguage) {
                setDescription(next)
              } else {
                setDescriptionByLanguage((current) => ({
                  ...current,
                  [language]: next,
                }))
              }
            }}
            rows={3}
            maxLength={2000}
            placeholder={t('dashboard.merchandise.form.descriptionPlaceholder')}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="merch-sizes" className={labelClass}>
                {t('dashboard.merchandise.form.sizesLabel')}
              </Label>
              <Input
                id="merch-sizes"
                value={sizes}
                onChange={(event) => setSizes(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.merchandise.form.sizesPlaceholder')}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="merch-colors" className={labelClass}>
                {t('dashboard.merchandise.form.coloursLabel')}
              </Label>
              <Input
                id="merch-colors"
                value={colors}
                onChange={(event) => setColors(event.target.value)}
                className={fieldClass}
                placeholder={t('dashboard.merchandise.form.coloursPlaceholder')}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              type="submit"
              disabled={busy}
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 flex-1 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
              size="lg"
            >
              {busy
                ? t('dashboard.merchandise.form.writing')
                : editing
                  ? t('dashboard.merchandise.form.save')
                  : t('dashboard.merchandise.form.create')}
            </Button>

            {editing && (
              <Button
                type="button"
                onClick={onCancel}
                variant="ghost"
                className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
              >
                {t('dashboard.merchandise.form.leave')}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
