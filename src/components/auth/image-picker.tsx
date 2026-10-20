import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ImagePlus, Loader2, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { env } from '@/lib/env.ts'
import { readToken } from '@/lib/token.ts'

const MAX_BYTES = 5 * 1024 * 1024

interface ImagePickerProps {
  id: string
  /** The address of the image that will be saved, if there is one. */
  value: string
  onChange: (url: string) => void
  /** Called when the upload fails, so the form can show the reason. */
  onError?: (message: string) => void
}

/**
 * Picks an image for a band or an activity, either by uploading a file or by
 * giving the address of one that is already online.
 *
 * The two are kept apart: an uploaded file has a path of its own, which is
 * not a web address and so does not belong in the address field.
 */
export function ImagePicker({
  id,
  value,
  onChange,
  onError,
}: ImagePickerProps) {
  const { t } = useTranslation()
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [uploaded, setUploaded] = useState<string | null>(null)
  const [address, setAddress] = useState('')

  async function onFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    if (file.size > MAX_BYTES) {
      onError?.(t('imagePicker.tooLarge'))
      event.target.value = ''
      return
    }

    setBusy(true)

    try {
      const body = new FormData()
      body.append('image', file)

      const token = readToken()

      const response = await fetch(`${env.apiUrl}/staff/uploads`, {
        method: 'POST',
        body,
        headers: {
          Accept: 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })

      const result = (await response.json()) as {
        data?: { url?: string }
        error?: { message?: string }
      }

      if (!response.ok || !result.data?.url) {
        throw new Error(result.error?.message ?? t('imagePicker.refused'))
      }

      setUploaded(result.data.url)
      setAddress('')
      onChange(result.data.url)
    } catch (error) {
      onError?.(
        error instanceof Error
          ? error.message
          : t('imagePicker.couldNotBeTaken'),
      )
    } finally {
      setBusy(false)
      event.target.value = ''
    }
  }

  function clear() {
    setUploaded(null)
    setAddress('')
    onChange('')
  }

  const shown = uploaded ?? address ?? value

  return (
    <div className="space-y-3">
      <Label
        htmlFor={id}
        className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
      >
        {t('imagePicker.picture')}
      </Label>

      <div className="flex flex-wrap items-start gap-4">
        <div className="border-canopy-700/70 bg-canopy-950/60 relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-none border">
          {shown ? (
            <>
              <img
                src={shown}
                alt=""
                className="size-full object-cover"
                onError={() => setUploaded(null)}
              />
              {!busy && (
                <button
                  type="button"
                  onClick={clear}
                  aria-label={t('imagePicker.remove')}
                  className="bg-canopy-950/80 text-vellum-300 hover:text-oxblood-300 border-canopy-700/70 absolute top-1 right-1 flex size-6 items-center justify-center rounded-none border"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </>
          ) : busy ? (
            <Loader2 className="text-moss-300 size-5 animate-spin" />
          ) : (
            <ImagePlus className="text-vellum-400/40 size-6" />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <input
            ref={inputRef}
            id={`${id}-file`}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            onChange={onFile}
            className="sr-only"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="border-moss-600/70 bg-canopy-950/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 w-full rounded-none text-[0.64rem] tracking-[0.2em] uppercase sm:w-auto"
          >
            {busy ? t('imagePicker.uploading') : t('imagePicker.upload')}
          </Button>

          <p className="text-vellum-400/50 text-xs">{t('imagePicker.or')}</p>

          <Input
            id={id}
            type="url"
            value={address}
            onChange={(event) => {
              const next = event.target.value
              setAddress(next)
              setUploaded(null)
              onChange(next)
            }}
            placeholder="https://…"
            aria-label={t('imagePicker.addressLabel')}
            className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-10 rounded-none"
          />
        </div>
      </div>
    </div>
  )
}
