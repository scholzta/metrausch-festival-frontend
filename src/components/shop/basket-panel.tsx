import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { useAuth } from '@/context/auth-context.tsx'
import { useBasket } from '@/context/basket-context.tsx'
import { resolveImageUrl, translateApiMessage } from '@/lib/api.ts'
import { formatPrice, placeOrder } from '@/lib/merch.ts'
import { localeFor } from '@/lib/locale.ts'

export function BasketPanel() {
  const { t, i18n } = useTranslation()
  const {
    lines,
    count,
    totalCents,
    setQuantity,
    remove,
    clear,
    isOpen,
    setOpen,
  } = useBasket()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function onCheckout() {
    setError(null)

    if (!user) {
      navigate('/login', { state: { from: '/merch' } })
      return
    }

    setBusy(true)

    try {
      await placeOrder(
        lines.map((line) => ({
          merchId: line.merchId,
          quantity: line.quantity,
          selectedSize: line.selectedSize,
          selectedColor: line.selectedColor,
        })),
      )
      clear()
      setOpen(false)
    } catch (caught) {
      setError(
        caught instanceof Error
          ? translateApiMessage(caught.message, t)
          : t('basket.couldNotBePlaced'),
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="border-gold-800/50 bg-canopy-950/98 w-full gap-0 border-l p-0 backdrop-blur-xl sm:max-w-md"
      >
        <div className="bg-bark-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

        <SheetHeader className="border-canopy-800/70 relative border-b px-6 py-6">
          <SheetTitle className="text-gilded font-display text-xl tracking-[0.2em] uppercase">
            {t('basket.title')}
          </SheetTitle>
          <SheetDescription className="text-vellum-400/70 text-[0.62rem] tracking-[0.3em] uppercase">
            {count === 0
              ? t('basket.nothingYet')
              : t('basket.summary', {
                  count,
                  price: formatPrice(totalCents, localeFor(i18n.language)),
                })}
          </SheetDescription>
        </SheetHeader>

        <div className="relative flex-1 overflow-y-auto px-6 py-5">
          {lines.length === 0 ? (
            <div className="text-vellum-400/60 flex flex-col items-center gap-4 py-16 text-center">
              <ShoppingBag className="text-vellum-400/30 size-10" />
              <p className="text-sm italic">{t('basket.stallIsOpen')}</p>
              <Button
                asChild
                variant="outline"
                className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.66rem] tracking-[0.22em] uppercase"
              >
                <Link to="/merch" onClick={() => setOpen(false)}>
                  {t('basket.toTheWares')}
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li
                  key={`${line.merchId}-${line.selectedSize ?? ''}-${line.selectedColor ?? ''}`}
                  className="border-canopy-800/70 flex gap-4 border-b pb-4"
                >
                  <div className="bg-canopy-950/70 border-canopy-700/70 flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-none border">
                    {line.imageUrl ? (
                      <img
                        src={resolveImageUrl(line.imageUrl) ?? undefined}
                        alt=""
                        className="size-full object-cover"
                      />
                    ) : (
                      <ShoppingBag className="text-vellum-400/25 size-6" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-display text-vellum-100 text-sm tracking-[0.1em] uppercase">
                      {line.name}
                    </p>
                    {(line.selectedSize || line.selectedColor) && (
                      <p className="text-vellum-400/60 mt-1 text-xs">
                        {[line.selectedSize, line.selectedColor]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="border-canopy-700/70 flex items-center rounded-none border">
                        <button
                          type="button"
                          onClick={() => setQuantity(line, line.quantity - 1)}
                          aria-label={t('basket.oneFewer', { name: line.name })}
                          className="text-vellum-400/80 hover:text-gold-300 flex size-7 items-center justify-center"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="text-vellum-200 w-8 text-center text-sm">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(line, line.quantity + 1)}
                          aria-label={t('basket.oneMore', { name: line.name })}
                          className="text-vellum-400/80 hover:text-gold-300 flex size-7 items-center justify-center"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      <span className="text-gold-300 font-display text-sm">
                        {formatPrice(
                          line.priceCents * line.quantity,
                          localeFor(i18n.language),
                        )}
                      </span>

                      <button
                        type="button"
                        onClick={() => remove(line)}
                        aria-label={t('basket.putBack', { name: line.name })}
                        className="text-vellum-400/50 hover:text-oxblood-300 flex size-7 items-center justify-center"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <SheetFooter className="border-canopy-800/70 relative border-t px-6 py-5">
            {error && (
              <p
                role="alert"
                className="border-oxblood-500/40 bg-oxblood-800/30 text-oxblood-300 w-full border px-3 py-2 text-sm"
              >
                {error}
              </p>
            )}

            <div className="flex w-full items-center justify-between">
              <span className="font-display text-vellum-400/70 text-[0.66rem] tracking-[0.24em] uppercase">
                {t('basket.toPay')}
              </span>
              <span className="text-gold-300 font-display text-xl">
                {formatPrice(totalCents, localeFor(i18n.language))}
              </span>
            </div>

            <Button
              onClick={onCheckout}
              disabled={busy}
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.68rem] font-semibold tracking-[0.24em] uppercase"
              size="lg"
            >
              {busy ? t('basket.placingTheOrder') : t('basket.payAtTheStall')}
            </Button>

            <p className="text-vellum-400/50 text-center text-xs">
              {t('basket.payOnCollectionNote')}
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
