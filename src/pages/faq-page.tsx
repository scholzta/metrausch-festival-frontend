import { useTranslation } from 'react-i18next'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { PageHeader } from '@/components/layout/page-header'
import { useApi } from '@/hooks/use-api.ts'
import { useContentLanguage } from '@/hooks/use-language.ts'
import { localisedText } from '@/lib/localised.ts'
import type { FaqItem } from '@/lib/faq.ts'

export default function FaqPage() {
  const { t } = useTranslation()
  const language = useContentLanguage()
  const { data, loading, error } = useApi<{ data: FaqItem[] }>('/faq')

  const items = data?.data ?? []

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow={t('faq.eyebrow')}
          title={t('faq.title')}
          note={t('faq.note')}
        />

        {loading && (
          <p className="text-vellum-400/60 mt-12 text-center text-sm italic">
            {t('faq.turningThePages')}
          </p>
        )}

        {error && (
          <p className="text-oxblood-300 mt-12 text-center text-sm">{error}</p>
        )}

        {!loading && !error && items.length === 0 && (
          <p className="text-vellum-400/60 mt-12 text-center text-sm italic">
            {t('faq.nothingWritten')}
          </p>
        )}

        {items.length > 0 && (
          <Accordion
            type="single"
            collapsible
            className="border-canopy-800/80 mt-12 w-full rounded-none border-t"
          >
            {items.map((item, index) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-canopy-800/80 rounded-none border-b"
              >
                <AccordionTrigger className="text-vellum-100 hover:text-gold-300 font-display rounded-none py-5 text-[0.9rem] tracking-[0.1em] uppercase">
                  <span className="text-gold-600/70 mr-4 text-[0.7rem]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {localisedText(
                    item.question,
                    item.translations,
                    language,
                    'question',
                  )}
                </AccordionTrigger>
                <AccordionContent className="text-vellum-300/80 text-[0.95rem] leading-relaxed">
                  {localisedText(
                    item.answer,
                    item.translations,
                    language,
                    'answer',
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </section>
  )
}
