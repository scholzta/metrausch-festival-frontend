import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

/**
 * The frame of an old terminal: a bar with a title along the top, the
 * screen itself, and a bar along the foot.
 */
export function TerminalWindow({
  title,
  meta,
  children,
  footer,
  className,
}: {
  title: string
  /** A little note in the top bar, such as the number of commands given. */
  meta?: ReactNode
  children: ReactNode
  /** The status along the foot of the window. */
  footer?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'border-moss-700/60 bg-canopy-950/90 rounded-none border shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]',
        className,
      )}
    >
      <div className="border-moss-800/70 bg-canopy-900/70 flex items-center justify-between gap-4 border-b px-4 py-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5" aria-hidden="true">
          </span>
          <span className="text-moss-300/80 font-mono text-[0.68rem] tracking-[0.18em]">
            {title}
          </span>
        </div>
        {meta && (
          <span className="text-gold-400/70 font-mono text-[0.68rem]">
            {meta}
          </span>
        )}
      </div>

      {children}

      {footer && (
        <div className="border-moss-800/70 bg-canopy-900/50 flex flex-wrap items-center justify-between gap-3 border-t px-4 py-2">
          {footer}
        </div>
      )}
    </div>
  )
}
