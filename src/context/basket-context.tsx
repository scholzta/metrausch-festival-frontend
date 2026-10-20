import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export interface BasketLine {
  merchId: string
  name: string
  priceCents: number
  imageUrl: string | null
  quantity: number
  selectedSize?: string | undefined
  selectedColor?: string | undefined
}

interface BasketContextValue {
  lines: BasketLine[]
  count: number
  totalCents: number
  add: (line: Omit<BasketLine, 'quantity'> & { quantity?: number }) => void
  setQuantity: (line: BasketLine, quantity: number) => void
  remove: (line: BasketLine) => void
  clear: () => void
  isOpen: boolean
  setOpen: (open: boolean) => void
}

const BasketContext = createContext<BasketContextValue | null>(null)

const STORAGE_KEY = 'metrausch.basket'

/** The same item in the same size and colour is the same line. */
function keyOf(line: {
  merchId: string
  selectedSize?: string | undefined
  selectedColor?: string | undefined
}) {
  return `${line.merchId}|${line.selectedSize ?? ''}|${line.selectedColor ?? ''}`
}

export function BasketProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BasketLine[]>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      return stored ? (JSON.parse(stored) as BasketLine[]) : []
    } catch {
      return []
    }
  })
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // Storage may be blocked; the basket then lasts only for this visit.
    }
  }, [lines])

  const add = useCallback<BasketContextValue['add']>((line) => {
    const quantity = line.quantity ?? 1

    setLines((current) => {
      const key = keyOf(line)
      const existing = current.find((item) => keyOf(item) === key)

      if (existing) {
        return current.map((item) =>
          keyOf(item) === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      return [...current, { ...line, quantity }]
    })

    setOpen(true)
  }, [])

  const setQuantity = useCallback<BasketContextValue['setQuantity']>(
    (line, quantity) => {
      setLines((current) =>
        quantity <= 0
          ? current.filter((item) => keyOf(item) !== keyOf(line))
          : current.map((item) =>
              keyOf(item) === keyOf(line) ? { ...item, quantity } : item,
            ),
      )
    },
    [],
  )

  const remove = useCallback<BasketContextValue['remove']>((line) => {
    setLines((current) => current.filter((item) => keyOf(item) !== keyOf(line)))
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const value = useMemo<BasketContextValue>(() => {
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      totalCents: lines.reduce(
        (sum, line) => sum + line.priceCents * line.quantity,
        0,
      ),
      add,
      setQuantity,
      remove,
      clear,
      isOpen,
      setOpen,
    }
  }, [lines, add, setQuantity, remove, clear, isOpen])

  return (
    <BasketContext.Provider value={value}>{children}</BasketContext.Provider>
  )
}

export function useBasket(): BasketContextValue {
  const context = useContext(BasketContext)

  if (!context) {
    throw new Error('useBasket must be used inside a BasketProvider')
  }

  return context
}
