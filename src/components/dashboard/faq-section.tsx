import { useEffect, useState } from 'react'
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { PageHeader } from '@/components/layout/page-header'
import { baseLanguage } from '@/i18n/languages.ts'
import { useContentLanguage } from '@/hooks/use-language.ts'
import { ApiError } from '@/lib/api.ts'
import {
  createFaq,
  deleteFaq,
  fetchAllFaq,
  reorderFaq,
  updateFaq,
  type FaqItem,
} from '@/lib/faq.ts'
import {
  localisedText,
  mergeTranslations,
  translationsByField,
  translationsForField,
} from '@/lib/localised.ts'
import {
  LanguageChips,
  TranslatedInput,
  TranslatedTextarea,
} from './translated-text'

/**
 * A question and its answer, written in more than one language.
 */
export interface FaqFormValues {
  question: string
  answer: string
  /** The question in the other languages, by language code. */
  questionByLanguage: Record<string, string>
  /** The answer in the other languages, by language code. */
  answerByLanguage: Record<string, string>
  isPublished: boolean
}

export function FaqSection() {
  const { t } = useTranslation()
  const [items, setItems] = useState<FaqItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [editing, setEditing] = useState<FaqItem | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  useEffect(() => {
    let cancelled = false

    fetchAllFaq()
      .then((result) => {
        if (!cancelled) setItems(result)
      })
      .catch((caught: unknown) => {
        if (cancelled) return
        setError(
          caught instanceof Error
            ? caught.message
            : t('dashboard.faq.readError'),
        )
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [t])

  async function onDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (!over || active.id === over.id) return

    const oldIndex = items.findIndex((item) => item.id === active.id)
    const newIndex = items.findIndex((item) => item.id === over.id)

    if (oldIndex === -1 || newIndex === -1) return

    const reordered = arrayMove(items, oldIndex, newIndex)
    setItems(reordered)
    setBusy(true)
    setError(null)

    try {
      const saved = await reorderFaq(reordered.map((item) => item.id))
      setItems(saved)
      setNotice(t('dashboard.faq.orderSaved'))
    } catch (caught) {
      // Put it back the way it was, since the server refused.
      setItems(items)
      setError(
        caught instanceof ApiError
          ? caught.reason
          : t('dashboard.faq.orderError'),
      )
    } finally {
      setBusy(false)
    }
  }

  async function onCreate(input: FaqFormValues) {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const created = await createFaq({
        question: input.question,
        answer: input.answer,
        isPublished: input.isPublished,
        translations: mergeTranslations(
          translationsForField(input.questionByLanguage, 'question'),
          translationsForField(input.answerByLanguage, 'answer'),
        ),
      })
      setItems((current) => [...current, created])
      setNotice(t('dashboard.faq.added'))
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : t('dashboard.faq.error'),
      )
    } finally {
      setBusy(false)
    }
  }

  async function onSave(item: FaqItem) {
    setError(null)
    setBusy(true)

    try {
      const saved = await updateFaq(item.id, {
        question: item.question,
        answer: item.answer,
        isPublished: item.isPublished,
        translations: item.translations as Record<
          string,
          Record<string, string>
        >,
      })
      setItems((current) =>
        current.map((entry) => (entry.id === saved.id ? saved : entry)),
      )
      setEditing(null)
      setNotice(t('dashboard.faq.changed'))
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : t('dashboard.faq.error'),
      )
    } finally {
      setBusy(false)
    }
  }

  async function onDelete(item: FaqItem) {
    setError(null)
    setBusy(true)

    try {
      await deleteFaq(item.id)
      setItems((current) => current.filter((entry) => entry.id !== item.id))
      setNotice(t('dashboard.faq.removed'))
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : t('dashboard.faq.error'),
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow={t('dashboard.faq.eyebrow')}
        title={t('dashboard.faq.title')}
        note={t('dashboard.faq.note')}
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

      {/* ── The list ─────────────────────────────────────────────── */}
      <div className="mt-10">
        <h2 className="font-display text-vellum-100 text-xl tracking-[0.14em] uppercase">
          {t('dashboard.faq.listHeading')}
        </h2>

        {loading && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            {t('dashboard.faq.loading')}
          </p>
        )}

        {!loading && items.length === 0 && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            {t('dashboard.faq.empty')}
          </p>
        )}

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={items.map((item) => item.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className="mt-4 space-y-2">
              {items.map((item) => (
                <SortableRow
                  key={item.id}
                  item={item}
                  busy={busy}
                  onEdit={() => setEditing(item)}
                  onDelete={() => onDelete(item)}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      </div>

      {/* ── Add or change ────────────────────────────────────────── */}
      {editing ? (
        <EditForm
          key={editing.id}
          item={editing}
          busy={busy}
          onCancel={() => setEditing(null)}
          onSave={onSave}
        />
      ) : (
        <NewForm busy={busy} onCreate={onCreate} />
      )}
    </>
  )
}

function SortableRow({
  item,
  busy,
  onEdit,
  onDelete,
}: {
  item: FaqItem
  busy: boolean
  onEdit: () => void
  onDelete: () => void
}) {
  const { t } = useTranslation()
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id })

  const language = useContentLanguage()
  const question =
    localisedText(item.question, item.translations, language, 'question') ?? ''
  const answer =
    localisedText(item.answer, item.translations, language, 'answer') ?? ''

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      className={`border-canopy-700/70 bg-canopy-900/50 flex items-center gap-3 rounded-none border p-3 ${
        isDragging ? 'border-gold-600/60 z-10 opacity-90 shadow-lg' : ''
      }`}
    >
      <button
        ref={setActivatorNodeRef}
        type="button"
        {...listeners}
        aria-label={t('dashboard.faq.moveAria', { question })}
        className="text-vellum-400/50 hover:text-gold-300 focus-visible:outline-gold-400 cursor-grab touch-none rounded-none p-1 focus-visible:outline-2 active:cursor-grabbing"
      >
        <GripVertical className="size-4" />
      </button>

      <div className="min-w-0 flex-1">
        <p className="text-vellum-200 truncate text-sm">{question}</p>
        <p className="text-vellum-400/50 mt-0.5 truncate text-xs">{answer}</p>
      </div>

      {!item.isPublished && (
        <Badge
          variant="outline"
          className="border-canopy-600/50 text-vellum-400/70 font-display shrink-0 rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
        >
          {t('dashboard.faq.hidden')}
        </Badge>
      )}

      <Button
        variant="ghost"
        onClick={onEdit}
        disabled={busy}
        aria-label={t('dashboard.faq.changeAria', { question })}
        className="text-vellum-400/70 hover:text-gold-300 shrink-0 rounded-none p-2"
      >
        <Pencil className="size-4" />
      </Button>

      <Button
        variant="ghost"
        onClick={onDelete}
        disabled={busy}
        aria-label={t('dashboard.faq.removeAria', { question })}
        className="text-vellum-400/50 hover:text-oxblood-300 shrink-0 rounded-none p-2"
      >
        <Trash2 className="size-4" />
      </Button>
    </li>
  )
}

function NewForm({
  busy,
  onCreate,
}: {
  busy: boolean
  onCreate: (input: FaqFormValues) => void
}) {
  const { t } = useTranslation()
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [questionByLanguage, setQuestionByLanguage] = useState<
    Record<string, string>
  >({})
  const [answerByLanguage, setAnswerByLanguage] = useState<
    Record<string, string>
  >({})
  const [language, setLanguage] = useState(baseLanguage)
  const [isPublished, setPublished] = useState(true)

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 mt-10 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          {t('dashboard.faq.newTitle')}
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          {t('dashboard.faq.newNote')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onCreate({
              question,
              answer,
              questionByLanguage,
              answerByLanguage,
              isPublished,
            })
            setQuestion('')
            setAnswer('')
            setQuestionByLanguage({})
            setAnswerByLanguage({})
          }}
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase">
              {t('dashboard.faq.languageLabel')}
            </span>
            <LanguageChips language={language} onChange={setLanguage} />
          </div>

          <TranslatedInput
            id="faq-question"
            label={t('dashboard.faq.questionLabel')}
            value={question}
            translations={questionByLanguage}
            language={language}
            onLanguageChange={setLanguage}
            showChips={false}
            onChange={(next) => {
              if (language === baseLanguage) {
                setQuestion(next)
              } else {
                setQuestionByLanguage((current) => ({
                  ...current,
                  [language]: next,
                }))
              }
            }}
            required
            maxLength={300}
            placeholder={t('dashboard.faq.questionPlaceholder')}
          />

          <TranslatedTextarea
            id="faq-answer"
            label={t('dashboard.faq.answerLabel')}
            value={answer}
            translations={answerByLanguage}
            language={language}
            onLanguageChange={setLanguage}
            showChips={false}
            onChange={(next) => {
              if (language === baseLanguage) {
                setAnswer(next)
              } else {
                setAnswerByLanguage((current) => ({
                  ...current,
                  [language]: next,
                }))
              }
            }}
            required
            rows={4}
            maxLength={4000}
            placeholder={t('dashboard.faq.answerPlaceholder')}
          />

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(event) => setPublished(event.target.checked)}
              className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
            />
            <span className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase">
              {t('dashboard.faq.showOnSite')}
            </span>
          </label>

          <Button
            type="submit"
            disabled={busy}
            className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
            size="lg"
          >
            <Plus className="size-4" />
            {busy ? t('dashboard.faq.writing') : t('dashboard.faq.addQuestion')}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

function EditForm({
  item,
  busy,
  onCancel,
  onSave,
}: {
  item: FaqItem
  busy: boolean
  onCancel: () => void
  onSave: (item: FaqItem) => void
}) {
  const { t } = useTranslation()
  const [question, setQuestion] = useState(item.question)
  const [answer, setAnswer] = useState(item.answer)
  const [questionByLanguage, setQuestionByLanguage] = useState(() =>
    translationsByField(item.translations, 'question'),
  )
  const [answerByLanguage, setAnswerByLanguage] = useState(() =>
    translationsByField(item.translations, 'answer'),
  )
  const [language, setLanguage] = useState(baseLanguage)
  const [isPublished, setPublished] = useState(item.isPublished)

  return (
    <Card className="border-gold-700/50 bg-canopy-900/50 mt-10 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          {t('dashboard.faq.editTitle')}
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          {t('dashboard.faq.editNote')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSave({
              ...item,
              question,
              answer,
              isPublished,
              translations: mergeTranslations(
                translationsForField(questionByLanguage, 'question'),
                translationsForField(answerByLanguage, 'answer'),
              ),
            })
          }}
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase">
              {t('dashboard.faq.languageLabel')}
            </span>
            <LanguageChips language={language} onChange={setLanguage} />
          </div>

          <TranslatedInput
            id="faq-edit-question"
            label={t('dashboard.faq.questionLabel')}
            value={question}
            translations={questionByLanguage}
            language={language}
            onLanguageChange={setLanguage}
            showChips={false}
            onChange={(next) => {
              if (language === baseLanguage) {
                setQuestion(next)
              } else {
                setQuestionByLanguage((current) => ({
                  ...current,
                  [language]: next,
                }))
              }
            }}
            required
            maxLength={300}
          />

          <TranslatedTextarea
            id="faq-edit-answer"
            label={t('dashboard.faq.answerLabel')}
            value={answer}
            translations={answerByLanguage}
            language={language}
            onLanguageChange={setLanguage}
            showChips={false}
            onChange={(next) => {
              if (language === baseLanguage) {
                setAnswer(next)
              } else {
                setAnswerByLanguage((current) => ({
                  ...current,
                  [language]: next,
                }))
              }
            }}
            required
            rows={4}
            maxLength={4000}
          />

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(event) => setPublished(event.target.checked)}
              className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
            />
            <span className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase">
              {t('dashboard.faq.showOnSite')}
            </span>
          </label>

          <div className="flex flex-wrap gap-3">
            <Button
              type="submit"
              disabled={busy}
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 flex-1 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
              size="lg"
            >
              {busy ? t('dashboard.faq.writing') : t('dashboard.faq.save')}
            </Button>

            <Button
              type="button"
              onClick={onCancel}
              variant="ghost"
              className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
            >
              {t('dashboard.faq.leave')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
