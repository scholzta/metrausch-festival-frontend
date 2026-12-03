import { useEffect, useState } from 'react'

/**
 * Reveals a text a piece at a time, the way an old terminal printed its
 * lines.
 *
 * The whole text is shown at once when the visitor has asked for less
 * movement.
 */
export function useTypewriter(text: string, msPerPiece = 8) {
  const [shown, setShown] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let frame = 0
    const started = performance.now()

    const tick = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setShown(text)
        setDone(true)
        return
      }

      const pieces = Math.floor((performance.now() - started) / msPerPiece)
      if (pieces >= text.length) {
        setShown(text)
        setDone(true)
        return
      }

      setShown(text.slice(0, pieces))
      setDone(false)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text, msPerPiece])

  return { shown, done }
}
