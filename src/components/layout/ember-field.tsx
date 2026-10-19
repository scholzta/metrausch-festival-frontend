import type { CSSProperties } from 'react'

/** Fixed values so the field is stable between renders. */
const embers = [
  { left: 4, size: 3, delay: 0, duration: 17, drift: 26 },
  { left: 11, size: 2, delay: 3.2, duration: 21, drift: -18 },
  { left: 18, size: 4, delay: 7.5, duration: 24, drift: 32 },
  { left: 27, size: 2, delay: 1.4, duration: 19, drift: -24 },
  { left: 35, size: 3, delay: 9.1, duration: 22, drift: 20 },
  { left: 44, size: 2, delay: 5.6, duration: 26, drift: -30 },
  { left: 52, size: 3, delay: 11.3, duration: 18, drift: 28 },
  { left: 61, size: 4, delay: 2.8, duration: 25, drift: -22 },
  { left: 68, size: 2, delay: 13.7, duration: 20, drift: 34 },
  { left: 76, size: 3, delay: 6.4, duration: 23, drift: -28 },
  { left: 83, size: 2, delay: 15.2, duration: 19, drift: 24 },
  { left: 91, size: 3, delay: 4.9, duration: 27, drift: -20 },
  { left: 96, size: 2, delay: 10.8, duration: 21, drift: 30 },
]

/**
 * Drifting embers over the hero. Purely decorative and hidden from
 * assistive technology.
 */
export function EmberField({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
    >
      {embers.map((ember, index) => (
        <span
          key={index}
          className="bg-gold-300/70 motion-safe:animate-ember absolute bottom-[-10%] rounded-full shadow-[0_0_6px_rgba(212,175,55,0.8)]"
          style={
            {
              left: `${ember.left}%`,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              animationDelay: `${ember.delay}s`,
              animationDuration: `${ember.duration}s`,
              '--drift': `${ember.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
