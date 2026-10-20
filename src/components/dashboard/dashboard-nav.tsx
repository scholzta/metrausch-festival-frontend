import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'

import { Rune } from '@/components/layout/rune'

const items = [
  {
    labelKey: 'dashboard.nav.ticketOrders',
    to: '/dashboard/ticket-orders',
    rune: 'laguz',
  },
  {
    labelKey: 'dashboard.nav.merchOrders',
    to: '/dashboard/merch-orders',
    rune: 'tiwaz',
  },
  { labelKey: 'dashboard.nav.bands', to: '/dashboard/bands', rune: 'jera' },
  {
    labelKey: 'dashboard.nav.activities',
    to: '/dashboard/activities',
    rune: 'mannaz',
  },
  {
    labelKey: 'dashboard.nav.merchandise',
    to: '/dashboard/merchandise',
    rune: 'ingwaz',
  },
  {
    labelKey: 'dashboard.nav.schedule',
    to: '/dashboard/schedule',
    rune: 'wunjo',
  },
  { labelKey: 'dashboard.nav.faq', to: '/dashboard/faq', rune: 'hagalaz' },
] as const

export function DashboardNav() {
  const { t } = useTranslation()

  return (
    <nav
      aria-label={t('dashboard.nav.ariaLabel')}
      className="lg:w-56 lg:shrink-0"
    >
      <span className="text-vellum-400/60 font-display hidden text-[0.6rem] tracking-[0.34em] uppercase lg:block">
        {t('dashboard.nav.heading')}
      </span>

      <ul className="border-canopy-800/80 -mx-6 flex gap-1 overflow-x-auto border-b px-6 pb-3 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:border-b-0 lg:px-0 lg:pb-0">
        {items.map((item) => (
          <li key={item.to} className="shrink-0 lg:shrink">
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `font-display flex items-center gap-3 rounded-none px-3 py-2.5 text-[0.7rem] tracking-[0.2em] uppercase transition-colors duration-300 ${
                  isActive
                    ? 'bg-canopy-900/70 text-gold-300'
                    : 'text-vellum-400/70 hover:bg-canopy-900/40 hover:text-gold-200'
                }`
              }
            >
              <Rune name={item.rune} className="h-4 w-3 shrink-0" />
              {t(item.labelKey)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
