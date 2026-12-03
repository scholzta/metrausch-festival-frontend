import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { TerminalWindow } from '@/components/lost/terminal-window'
import { Button } from '@/components/ui/button'
import { adventureKeys } from '@/config/lost-adventure'
import { useLostAdventure } from '@/hooks/use-lost-adventure'
import { useTypewriter } from '@/hooks/use-typewriter'
import { cn } from '@/lib/utils'

/**
 * The walk itself: the scrollback of what has been done, the scene the
 * walker stands in, and the choices on offer there.
 */
export function LostAdventure() {
  const { t, i18n } = useTranslation()
  const { state, scene, choices, choose, restart } = useLostAdventure()

  const text = scene ? t(adventureKeys.sceneText(scene.id)) : ''
  const { shown, done } = useTypewriter(text)

  const screenRef = useRef<HTMLDivElement>(null)

  // A choice without a written outcome prints nothing, so that a scene can
  // be put together without words for every one of its buttons.
  const log = state.log.filter(
    (line) => line.kind === 'system' || i18n.exists(line.key),
  )

  useEffect(() => {
    const screen = screenRef.current
    if (screen) screen.scrollTop = screen.scrollHeight
  }, [log.length])

  return (
    <TerminalWindow
      title={t('notFound.game.terminal')}
      meta={t('notFound.game.steps', { count: state.steps })}
      footer={
        <>
          <span className="text-moss-400/80 font-mono text-[0.68rem]">
            {t('notFound.game.bag')}:{' '}
            {state.items.length > 0
              ? state.items
                  .map((item) => t(adventureKeys.item(item)))
                  .join(', ')
              : t('notFound.game.bagEmpty')}
          </span>
          <button
            type="button"
            onClick={restart}
            className="text-gold-400/80 hover:text-gold-200 font-mono text-[0.68rem] underline underline-offset-4"
          >
            {t('notFound.game.restart')}
          </button>
        </>
      }
    >
      {/* ── The scrollback ─────────────────────────────────────── */}
      <div
        ref={screenRef}
        className="border-moss-800/70 h-40 scrollbar-none overflow-y-auto border-b px-4 py-3 sm:h-52 sm:px-5"
        aria-live="polite"
        aria-relevant="additions"
      >
        {log.map((line, index) => (
          <p
            key={`${index}-${line.key}`}
            className={cn(
              'font-mono text-[0.8rem] leading-relaxed',
              line.kind === 'command' && 'text-gold-300',
              line.kind === 'story' && 'text-vellum-300/75 pl-4',
              line.kind === 'system' && 'text-moss-400/70 italic',
            )}
          >
            {line.kind === 'command' && (
              <span className="text-gold-500">&gt; </span>
            )}
            {line.kind === 'system' && (
              <span className="text-moss-600"># </span>
            )}
            {t(line.key)}
          </p>
        ))}
      </div>

      {/* ── The scene ──────────────────────────────────────────── */}
      <div className="px-4 py-5 sm:px-5">
        {scene && !state.ended && (
          <>
            <h2 className="text-moss-400/90 font-mono text-[0.68rem] tracking-[0.22em] uppercase">
              {t(adventureKeys.sceneTitle(scene.id))}
            </h2>

            <p className="text-vellum-200/90 mt-3 min-h-[4.5rem] font-mono text-[0.85rem] leading-relaxed whitespace-pre-line">
              {shown}
              {done && (
                <span
                  className="text-gold-400 ml-0.5 animate-pulse"
                  aria-hidden="true"
                >
                  ▊
                </span>
              )}
            </p>

            <p className="text-gold-500/80 mt-6 font-mono text-[0.75rem]">
              {t('notFound.game.whatNow')}
            </p>

            <ul className="mt-3 flex flex-wrap gap-2">
              {choices.map((choice) => (
                <li key={choice.id}>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => choose(choice.id)}
                    className="border-moss-700/70 bg-canopy-900/40 text-vellum-200 hover:border-gold-500/70 hover:bg-canopy-800 hover:text-gold-200 h-auto rounded-none px-3 py-1.5 font-mono text-[0.78rem] font-normal whitespace-normal"
                  >
                    <span className="text-gold-400" aria-hidden="true">
                      &gt;
                    </span>
                    {t(adventureKeys.choice(scene.id, choice.id))}
                  </Button>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* ── The way out ──────────────────────────────────────── */}
        {state.ended && (
          <div>
            <p className="font-display text-gold-300 text-lg tracking-[0.14em] uppercase">
              {t('notFound.game.ending.title')}
            </p>
            <p className="text-vellum-200/90 mt-3 font-mono text-[0.85rem] leading-relaxed">
              {t('notFound.game.ending.text')}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 hover:from-gold-200 hover:to-gold-600 rounded-none border bg-gradient-to-b text-[0.7rem] font-semibold tracking-[0.26em] uppercase"
              >
                <Link to="/">{t('notFound.game.ending.home')}</Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={restart}
                className="border-moss-600/70 bg-canopy-900/50 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none text-[0.7rem] tracking-[0.26em] uppercase"
              >
                {t('notFound.game.ending.again')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </TerminalWindow>
  )
}
