import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { Link, NavLink } from 'react-router'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { site, festivalYearRoman } from '@/config/site'
import { navigation } from '@/config/navigation'
import { BranchDivider } from './branch-divider'
import { BrandMark } from './brand-mark'
import { Canopy } from './canopy'
import { OrnamentRule } from './ornament-rule'
import { Rune } from './rune'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      {/* leaves closing in overhead */}
      <Canopy className="text-canopy-800/70 pointer-events-none absolute inset-x-0 top-0 h-16" />

      <div className="relative">
        <div
          className={`absolute inset-0 transition-colors duration-500 ${
            scrolled
              ? 'bg-canopy-950/95 backdrop-blur-md'
              : 'bg-canopy-950/60 backdrop-blur-sm'
          }`}
        />
        <div className="bg-bark-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />

        <nav
          aria-label="Primary"
          className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 lg:px-8"
        >
          {/* ── Sigil and wordmark ─────────────────────────────────── */}
          <Link
            to="/"
            className="group focus-visible:outline-gold-400 flex items-center gap-3.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span className="text-gold-500 group-hover:text-gold-300 relative transition-all duration-500 group-hover:drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
              <BrandMark className="size-9" />
              <span className="bg-gold-500/0 group-hover:bg-gold-500/25 absolute inset-0 -z-10 rounded-full blur-lg transition-colors duration-500" />
            </span>

            <span className="flex flex-col leading-none">
              <span className="text-gilded font-display text-lg font-semibold tracking-[0.22em] uppercase">
                Metrausch
              </span>
              <span className="text-vellum-400/70 mt-1.5 text-[0.58rem] font-medium tracking-[0.42em] uppercase">
                Festival {festivalYearRoman}
              </span>
            </span>
          </Link>

          {/* ── The written words ──────────────────────────────────── */}
          <ul className="hidden items-center lg:flex">
            {navigation.map((item, index) => (
              <li key={item.to} className="flex items-center">
                {index > 0 && (
                  <BranchDivider className="text-moss-500/70 h-6 w-4" />
                )}
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `group font-display focus-visible:outline-gold-400 relative px-5 py-2 text-[0.7rem] font-medium tracking-[0.26em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                      isActive
                        ? 'text-gold-300 drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                        : 'text-vellum-300/75 hover:text-gold-300 hover:drop-shadow-[0_0_10px_rgba(212,175,55,0.45)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={`bg-gold-400 absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rotate-45 transition-all duration-300 ${
                          isActive
                            ? 'scale-100 opacity-100'
                            : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-70'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* ── The summons and the menu ───────────────────────────── */}
          <div className="flex items-center gap-3">
            <Button
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 hover:from-gold-200 hover:to-gold-600 hidden rounded-none border bg-gradient-to-b text-[0.68rem] font-semibold tracking-[0.24em] uppercase shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(212,175,55,0.45)] sm:inline-flex"
              size="lg"
            >
              Tickets
            </Button>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open the menu"
                  className="border-moss-600/50 bg-canopy-900/70 text-gold-400 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none lg:hidden"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="border-moss-600/40 bg-canopy-950/98 w-[19rem] gap-0 border-l p-0 backdrop-blur-xl sm:max-w-[19rem]"
              >
                <div className="bg-bark-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

                <div className="relative flex h-full flex-col">
                  <div className="flex flex-col items-center gap-3 px-8 pt-10 pb-7 text-center">
                    <BrandMark className="text-moss-400 size-12" />
                    <SheetTitle className="text-gilded font-display text-base tracking-[0.24em] uppercase">
                      {site.name}
                    </SheetTitle>
                    <SheetDescription className="text-vellum-400/70 text-[0.6rem] tracking-[0.36em] uppercase">
                      Choose thy gate
                    </SheetDescription>
                    <OrnamentRule className="text-moss-500/70 mt-1 h-4 w-40" />
                  </div>

                  <ul className="relative flex flex-col px-4">
                    {navigation.map((item, index) => (
                      <li key={item.to}>
                        <NavLink
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          className={({ isActive }) =>
                            `border-canopy-700/70 font-display flex items-baseline gap-4 border-b px-4 py-4 text-sm tracking-[0.2em] uppercase transition-colors duration-300 ${
                              isActive
                                ? 'text-gold-300'
                                : 'text-vellum-300/80 hover:text-gold-300'
                            }`
                          }
                        >
                          <span className="text-moss-500/80 flex w-4 justify-center">
                            <Rune name={item.rune} className="h-4 w-3" />
                          </span>
                          {item.label}
                        </NavLink>
                        {index === navigation.length - 1 && (
                          <OrnamentRule className="text-moss-600/50 mt-6 h-4 w-full" />
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-auto px-8 pt-8 pb-10">
                    <Button
                      onClick={() => setMenuOpen(false)}
                      className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 w-full rounded-none border bg-gradient-to-b text-[0.68rem] font-semibold tracking-[0.24em] uppercase"
                      size="lg"
                    >
                      Tickets
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>

      {/* the mossy rule beneath */}
      <div className="via-moss-600/40 h-px bg-gradient-to-r from-transparent to-transparent" />
    </header>
  )
}
