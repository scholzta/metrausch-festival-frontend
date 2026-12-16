import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink } from 'react-router'

import { useAuth } from '@/context/auth-context.tsx'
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
import { UserMenu } from '@/components/auth/user-menu'
import { BranchDivider } from './branch-divider'
import { BrandMark } from './brand-mark'
import { LanguageSwitcher } from './language-switcher'
import { Canopy } from './canopy'
import { OrnamentRule } from './ornament-rule'
import { Rune } from './rune'
import { TreeLine } from './tree-line'

export function SiteHeader() {
  const { t } = useTranslation()
  const { user } = useAuth()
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
          className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6 lg:px-8 xl:gap-6"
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
          {/*
            Seven entries do not fit beside the wordmark and the account
            menu on a narrow screen, so the written words step aside for the
            sheet menu until there is room for them.
          */}
          <ul className="hidden items-center xl:flex">
            {navigation.map((item, index) => (
              <li key={item.to} className="flex items-center">
                {index > 0 && (
                  <BranchDivider className="text-moss-500/70 h-6 w-3.5" />
                )}
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `group font-display focus-visible:outline-gold-400 relative px-3.5 py-2 text-[0.7rem] font-medium tracking-[0.17em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                      isActive
                        ? 'text-gold-300 drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                        : 'text-vellum-300/75 hover:text-gold-300 hover:drop-shadow-[0_0_10px_rgba(212,175,55,0.45)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {t(item.labelKey)}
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
            <LanguageSwitcher />
            <UserMenu />

            <Button
              className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 hover:from-gold-200 hover:to-gold-600 hidden rounded-none border bg-gradient-to-b text-[0.68rem] font-semibold tracking-[0.24em] uppercase shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(212,175,55,0.45)] sm:inline-flex"
              size="lg"
            >
              <Link to="/tickets">{t('nav.tickets')}</Link>
            </Button>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={t('nav.openMenu')}
                  className="border-moss-600/50 bg-canopy-900/70 text-gold-400 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 rounded-none xl:hidden"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                // shadcn pins side panels to w-3/4, so the width is set
                // inline to make the overlay cover the whole screen.
                style={{ width: '100%', maxWidth: '100%' }}
                className="border-moss-600/40 bg-canopy-950/98 [&_[data-slot=sheet-close]]:text-gold-400 [&_[data-slot=sheet-close]]:hover:bg-canopy-800 [&_[data-slot=sheet-close]]:hover:text-gold-200 w-full gap-0 border-l p-0 backdrop-blur-xl"
              >
                <Canopy className="text-canopy-700/60 pointer-events-none absolute inset-x-0 top-0 h-24" />
                <TreeLine className="text-forest-deep pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full" />
                <div className="bg-bark-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

                {/*
                  The title and the ticket button are pinned; only the list of
                  entries scrolls. On a short phone that keeps both the
                  heading and the button on screen, and the list can still be
                  scrolled if it does not fit.
                */}
                <div className="relative flex h-full flex-col">
                  <div className="relative flex flex-col items-center gap-2 px-8 pt-12 pb-4 text-center">
                    <BrandMark className="text-gold-400 size-12" />
                    <SheetTitle className="text-gilded font-display text-xl tracking-[0.24em] uppercase">
                      {site.name}
                    </SheetTitle>
                    <SheetDescription className="text-vellum-400/70 text-[0.6rem] tracking-[0.36em] uppercase">
                      {t('nav.chooseGate')}
                    </SheetDescription>
                    <OrnamentRule className="text-moss-500/70 mt-1 h-3.5 w-44" />
                  </div>

                  <nav className="relative min-h-0 flex-1 overflow-hidden">
                    <ul className="justify-[safe_center] flex h-full scrollbar-none flex-col overflow-y-auto px-8">
                      {navigation.map((item, index) => (
                        <li key={item.to}>
                          <NavLink
                            to={item.to}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                              `border-canopy-700/70 font-display flex items-center justify-center gap-5 border-b px-4 py-3 text-lg tracking-[0.24em] uppercase transition-colors duration-300 ${
                                isActive
                                  ? 'text-gold-300'
                                  : 'text-vellum-300/80 hover:text-gold-300'
                              }`
                            }
                          >
                            <span className="text-moss-500/80 flex w-4 justify-center">
                              <Rune name={item.rune} className="h-5 w-3.5" />
                            </span>
                            {t(item.labelKey)}
                          </NavLink>
                          {index === navigation.length - 1 && (
                            <OrnamentRule className="text-moss-600/50 mt-4 h-3.5 w-full" />
                          )}
                        </li>
                      ))}
                    </ul>

                    {/* hints that the list continues */}
                    <div className="from-canopy-950 pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b to-transparent" />
                    <div className="from-canopy-950 pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t to-transparent" />
                  </nav>

                  <div className="relative flex flex-col gap-3 px-8 pt-4 pb-8">
                    {!user && (
  <Button
    asChild
    variant="outline"
    className="border-moss-600/60 bg-canopy-900/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 mx-auto w-full max-w-sm rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
    size="lg"
  >
    <Link to="/login" onClick={() => setMenuOpen(false)}>
      {t('auth.signIn')}
    </Link>
  </Button>

                    )}

                    {user && (
                    <UserMenu />
                    )}

  <Button
    asChild
    className="border-gold-600/60 from-gold-300 via-gold-500 to-gold-700 font-display text-canopy-950 mx-auto w-full max-w-sm rounded-none border bg-gradient-to-b text-[0.68rem] font-semibold tracking-[0.24em] uppercase"
    size="lg"
  >
    <Link to="/tickets" onClick={() => setMenuOpen(false)}>
      {t('nav.tickets')}
    </Link>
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
