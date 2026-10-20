import { Outlet } from 'react-router'

import { DashboardNav } from './dashboard-nav'

/**
 * The frame the moderator tools sit in: a menu down the side and the
 * section that is open beside it.
 */
export function DashboardShell() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 lg:flex-row lg:gap-12 lg:px-8 lg:py-14">
      <DashboardNav />

      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}
