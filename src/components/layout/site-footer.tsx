import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { OrnamentRule } from './ornament-rule'
import { navigation } from '@/config/navigation'
import { site } from '@/config/site'

export function SiteFooter() {
  const { t } = useTranslation()

  return (
    <footer className="border-canopy-800 relative overflow-hidden border-t px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <OrnamentRule className="text-moss-600/60 h-4 w-56" />
        <p className="font-display text-vellum-400/60 text-xs tracking-[0.34em] uppercase">
          {site.name} · {site.location.city}
        </p>
        <nav
          aria-label={t('nav.footer')}
          className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-vellum-400/50 font-display hover:text-gold-300 text-[0.62rem] tracking-[0.26em] uppercase transition-colors"
            >
              {t(item.labelKey)}
            </Link>
          ))}

            <Link
              key="impressum"
              to="impressum"
              className="text-vellum-400/50 font-display hover:text-gold-300 text-[0.62rem] tracking-[0.26em] uppercase transition-colors"
            >
            Impressum
            </Link>
            <Link
              key="terms-and-conditions"
              to="terms-and-conditions"
              className="text-vellum-400/50 font-display hover:text-gold-300 text-[0.62rem] tracking-[0.26em] uppercase transition-colors"
            >
            Terms and Conditions
            </Link>

        </nav>
      </div>
    </footer>
  )
}
