import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'

import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

/**
 * The frame every page sits in: the header, the page itself, and the
 * footer at the foot of the wood.
 */
export function RootLayout() {
  const { pathname } = useLocation()

  // A router keeps the scroll position between routes, which is not what
  // anyone wants from a site like this.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="bg-canopy-950 text-vellum-200 flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
