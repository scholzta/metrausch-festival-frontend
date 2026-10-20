import { useCallback, useEffect, useState } from 'react'

/** A ticket the visitor has chosen but not yet bought. */
export interface TicketSelection {
  id: string
  kindId: string
  kindName: string
  priceCents: number
  guestName: string
  guestBirthdate: string
}

const STORAGE_KEY = 'metrausch.ticket-selection'

function read(): TicketSelection[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as TicketSelection[]) : []
  } catch {
    return []
  }
}

/**
 * The tickets the visitor has chosen. They are kept in the browser until
 * they are checked out, so a reload does not lose them.
 */
export function useTicketSelection() {
  const [lines, setLines] = useState<TicketSelection[]>(read)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // Storage may be blocked; the selection then lasts for this visit only.
    }
  }, [lines])

  const add = useCallback(
    (kind: { id: string; name: string; priceCents: number }) => {
      setLines((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          kindId: kind.id,
          kindName: kind.name,
          priceCents: kind.priceCents,
          guestName: '',
          guestBirthdate: '',
        },
      ])
    },
    [],
  )

  const update = useCallback(
    (id: string, values: Partial<Omit<TicketSelection, 'id'>>) => {
      setLines((current) =>
        current.map((line) => (line.id === id ? { ...line, ...values } : line)),
      )
    },
    [],
  )

  const remove = useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.id !== id))
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const totalCents = lines.reduce((sum, line) => sum + line.priceCents, 0)
  const ready =
    lines.length > 0 &&
    lines.every((line) => line.guestName && line.guestBirthdate)

  return { lines, add, update, remove, clear, totalCents, ready }
}
