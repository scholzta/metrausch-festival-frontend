import type { CSSProperties } from 'react'

/** Fixed values so the field is stable between renders. */
const fireflies = [
  { left: 6, size: 3, delay: 0, duration: 22, drift: 34 },
  { left: 13, size: 2, delay: 2.6, duration: 26, drift: -26 },
  { left: 21, size: 4, delay: 6.1, duration: 29, drift: 40 },
  { left: 29, size: 2, delay: 1.2, duration: 24, drift: -32 },
  { left: 37, size: 3, delay: 8.4, duration: 27, drift: 28 },
  { left: 45, size: 2, delay: 4.3, duration: 31, drift: -36 },
  { left: 53, size: 3, delay: 10.2, duration: 23, drift: 30 },
  { left: 61, size: 2, delay: 12.7, duration: 28, drift: -24 },
  { left: 68, size: 4, delay: 3.1, duration: 25, drift: 38 },
  { left: 75, size: 2, delay: 14.4, duration: 30, drift: -28 },
  { left: 82, size: 3, delay: 5.8, duration: 24, drift: 32 },
  { left: 89, size: 2, delay: 9.6, duration: 27, drift: -30 },
  { left: 95, size: 3, delay: 16.2, duration: 26, drift: 26 },
]

/**
 * Fireflies drifting up through the dark. Purely decorative and hidden
 * from assistive technology.
 */
export function FireflyField({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
    >
      {fireflies.map((fly, index) => (
        <span
          key={index}
          className="bg-fern-200 motion-safe:animate-firefly absolute bottom-[-10%] rounded-full shadow-[0_0_8px_rgba(200,255,140,0.9)]"
          style={
            {
              left: `${fly.left}%`,
              width: `${fly.size}px`,
              height: `${fly.size}px`,
              animationDelay: `${fly.delay}s`,
              animationDuration: `${fly.duration}s`,
              '--drift': `${fly.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
