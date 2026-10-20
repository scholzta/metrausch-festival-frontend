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
import { PageHeader } from '@/components/layout/page-header'
import { ApiError } from '@/lib/api.ts'
import {
  createFaq,
  deleteFaq,
  fetchAllFaq,
  reorderFaq,
  updateFaq,
  type FaqItem,
} from '@/lib/faq.ts'

export function FaqSection() {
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
            : 'The list could not be read.',
        )
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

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
      setNotice('The order is saved.')
    } catch (caught) {
      // Put it back the way it was, since the server refused.
      setItems(items)
      setError(
        caught instanceof ApiError
          ? caught.reason
          : 'The order could not be saved.',
      )
    } finally {
      setBusy(false)
    }
  }

  async function onCreate(input: {
    question: string
    answer: string
    isPublished: boolean
  }) {
    setError(null)
    setNotice(null)
    setBusy(true)

    try {
      const created = await createFaq(input)
      setItems((current) => [...current, created])
      setNotice('The question has been added.')
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That did not take hold.',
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
      })
      setItems((current) =>
        current.map((entry) => (entry.id === saved.id ? saved : entry)),
      )
      setEditing(null)
      setNotice('The question has been changed.')
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That did not take hold.',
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
      setNotice('The question has been taken out.')
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.reason : 'That did not take hold.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="The Codex"
        title="Questions"
        note="Every question, and the order they are asked in. Drag them to rearrange."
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
          The list
        </h2>

        {loading && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            Opening the codex…
          </p>
        )}

        {!loading && items.length === 0 && (
          <p className="text-vellum-400/60 mt-4 text-sm italic">
            No questions yet. Add the first one below.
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
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id })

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
        aria-label={`Move the question: ${item.question}`}
        className="text-vellum-400/50 hover:text-gold-300 focus-visible:outline-gold-400 cursor-grab touch-none rounded-none p-1 focus-visible:outline-2 active:cursor-grabbing"
      >
        <GripVertical className="size-4" />
      </button>

      <div className="min-w-0 flex-1">
        <p className="text-vellum-200 truncate text-sm">{item.question}</p>
        <p className="text-vellum-400/50 mt-0.5 truncate text-xs">
          {item.answer}
        </p>
      </div>

      {!item.isPublished && (
        <Badge
          variant="outline"
          className="border-canopy-600/50 text-vellum-400/70 font-display shrink-0 rounded-none text-[0.54rem] tracking-[0.2em] uppercase"
        >
          Hidden
        </Badge>
      )}

      <Button
        variant="ghost"
        onClick={onEdit}
        disabled={busy}
        aria-label={`Change the question: ${item.question}`}
        className="text-vellum-400/70 hover:text-gold-300 shrink-0 rounded-none p-2"
      >
        <Pencil className="size-4" />
      </Button>

      <Button
        variant="ghost"
        onClick={onDelete}
        disabled={busy}
        aria-label={`Take the question out: ${item.question}`}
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
  onCreate: (input: {
    question: string
    answer: string
    isPublished: boolean
  }) => void
}) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [isPublished, setPublished] = useState(true)

  return (
    <Card className="border-canopy-700/70 bg-canopy-900/50 mt-10 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          A new question
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          It goes to the end of the list until it is dragged somewhere else.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onCreate({ question, answer, isPublished })
            setQuestion('')
            setAnswer('')
          }}
          className="space-y-5"
        >
          <div className="space-y-2">
            <Label
              htmlFor="faq-question"
              className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
            >
              Question
            </Label>
            <Input
              id="faq-question"
              required
              maxLength={300}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
              placeholder="Where is the festival?"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="faq-answer"
              className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
            >
              Answer
            </Label>
            <Textarea
              id="faq-answer"
              required
              rows={4}
              maxLength={4000}
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 placeholder:text-vellum-400/40 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 rounded-none"
              placeholder="In the woods, near the old road."
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(event) => setPublished(event.target.checked)}
              className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
            />
            <span className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase">
              Show it on the site
            </span>
          </label>

          <Button
            type="submit"
            disabled={busy}
            className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
            size="lg"
          >
            <Plus className="size-4" />
            {busy ? 'Writing…' : 'Add the question'}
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
  const [question, setQuestion] = useState(item.question)
  const [answer, setAnswer] = useState(item.answer)
  const [isPublished, setPublished] = useState(item.isPublished)

  return (
    <Card className="border-gold-700/50 bg-canopy-900/50 mt-10 rounded-none">
      <CardHeader>
        <CardTitle className="font-display text-vellum-100 text-lg tracking-[0.14em] uppercase">
          Change this question
        </CardTitle>
        <CardDescription className="text-vellum-400/70">
          It keeps its place in the list.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSave({ ...item, question, answer, isPublished })
          }}
          className="space-y-5"
        >
          <div className="space-y-2">
            <Label
              htmlFor="faq-edit-question"
              className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
            >
              Question
            </Label>
            <Input
              id="faq-edit-question"
              required
              maxLength={300}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 h-11 rounded-none"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="faq-edit-answer"
              className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase"
            >
              Answer
            </Label>
            <Textarea
              id="faq-edit-answer"
              required
              rows={4}
              maxLength={4000}
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              className="border-canopy-700/70 bg-canopy-950/60 text-vellum-100 focus-visible:border-moss-500 focus-visible:ring-moss-500/30 rounded-none"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(event) => setPublished(event.target.checked)}
              className="border-canopy-700/70 bg-canopy-950/60 focus-visible:border-moss-500 accent-gold-400 size-4"
            />
            <span className="font-display text-vellum-300 text-[0.68rem] tracking-[0.22em] uppercase">
              Show it on the site
            </span>
          </label>

          <div className="flex flex-wrap gap-3">
            <Button
              type="submit"
              disabled={busy}
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 flex-1 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
              size="lg"
            >
              {busy ? 'Writing…' : 'Save the changes'}
            </Button>

            <Button
              type="button"
              onClick={onCancel}
              variant="ghost"
              className="text-vellum-400/70 hover:text-gold-300 font-display rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
            >
              Leave it be
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
