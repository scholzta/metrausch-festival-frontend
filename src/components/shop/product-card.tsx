import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useBasket } from '@/context/basket-context.tsx'
import { useContentLanguage } from '@/hooks/use-language.ts'
import { resolveImageUrl } from '@/lib/api.ts'
import { localisedText } from '@/lib/localised.ts'
import { formatPrice, type MerchItem } from '@/lib/merch.ts'
import { localeFor } from '@/lib/locale.ts'

export function ProductCard({ item }: { item: MerchItem }) {
  const { t, i18n } = useTranslation()
  const language = useContentLanguage()
  const { add } = useBasket()
  const [size, setSize] = useState<string | undefined>(undefined)
  const [color, setColor] = useState<string | undefined>(undefined)

  const needsSize = item.availableSizes.length > 0
  const needsColor = item.availableColors.length > 0
  const ready = (!needsSize || size) && (!needsColor || color)

  return (
    <Card className="group border-canopy-700/70 bg-canopy-900/50 hover:border-gold-700/60 relative flex flex-col overflow-hidden rounded-none transition-colors duration-300">
      <span className="via-gold-500/60 absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {item.imageUrl ? (
        <div className="bg-canopy-950/60 aspect-[4/3] overflow-hidden">
          <img
            src={resolveImageUrl(item.imageUrl) ?? undefined}
            alt={item.name}
            loading="lazy"
            className="size-full object-cover opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        </div>
      ) : (
        <div className="bg-canopy-950/60 text-vellum-400/25 flex aspect-[4/3] items-center justify-center">
          <svg viewBox="0 0 64 64" fill="none" className="size-16">
            <circle
              cx="32"
              cy="32"
              r="26"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.5"
            />
            <path
              d="M32 18c6 7 3 10 0 13 3 0 5-3 5-6 4 4 7 9 7 15a12 12 0 0 1-24 0c0-7 6-12 8-17 1 3 1 5 0 7-1-4 0-7 4-12Z"
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.7"
            />
          </svg>
        </div>
      )}

      <CardContent className="flex flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-vellum-100 text-lg tracking-[0.12em] uppercase">
            {item.name}
          </h3>
          <span className="text-gold-300 font-display text-lg tracking-[0.06em]">
            {formatPrice(item.priceCents, localeFor(i18n.language))}
          </span>
        </div>

        {item.description && (
          <p className="text-vellum-300/70 mt-2 text-sm leading-relaxed">
            {localisedText(
              item.description,
              item.translations,
              language,
              'description',
            )}
          </p>
        )}

        {needsSize && (
          <Options
            label={t('merch.size')}
            options={item.availableSizes}
            value={size}
            onChange={setSize}
          />
        )}

        {needsColor && (
          <Options
            label={t('merch.colour')}
            options={item.availableColors}
            value={color}
            onChange={setColor}
          />
        )}

        <Button
          onClick={() =>
            add({
              merchId: item.id,
              name: item.name,
              priceCents: item.priceCents,
              imageUrl: item.imageUrl,
              quantity: 1,
              selectedSize: size,
              selectedColor: color,
            })
          }
          disabled={!ready}
          className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 disabled:border-moss-700/70 disabled:from-canopy-800/70 disabled:to-canopy-800/70 disabled:text-gold-300/90 mt-auto w-full rounded-none border bg-gradient-to-b text-[0.66rem] font-semibold tracking-[0.24em] uppercase disabled:border-dashed disabled:opacity-100 disabled:shadow-none"
        >
          {t('merch.addToBasket')}
        </Button>

        <p
          role="status"
          className="text-moss-300/70 min-h-4 pt-2 text-center text-[0.68rem] italic"
        >
          {!ready &&
            t('merch.chooseFirst', {
              options: [
                needsSize ? t('merch.aSize') : null,
                needsColor ? t('merch.aColour') : null,
              ]
                .filter(Boolean)
                .join(` ${t('merch.and')} `),
            })}
        </p>
      </CardContent>
    </Card>
  )
}

function Options({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string | undefined
  onChange: (value: string) => void
}) {
  return (
    <fieldset className="mt-4">
      <legend className="font-display text-vellum-400/70 text-[0.6rem] tracking-[0.24em] uppercase">
        {label}
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={value === option}
            className={`font-display rounded-none border px-3 py-1.5 text-[0.62rem] tracking-[0.16em] uppercase transition-colors duration-300 ${
              value === option
                ? 'border-gold-400/80 bg-gold-500/15 text-gold-200'
                : 'border-canopy-700/70 text-vellum-400/75 hover:border-gold-700/60 hover:text-gold-300'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
