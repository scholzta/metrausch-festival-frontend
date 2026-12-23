import { createBrowserRouter, Navigate } from 'react-router'

import { RequireRole } from '@/components/auth/require-role.tsx'
import { RootLayout } from '@/components/layout/root-layout.tsx'
import { ActivitiesSection } from '@/components/dashboard/activities-section'
import { BandsSection } from '@/components/dashboard/bands-section'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { FaqSection } from '@/components/dashboard/faq-section'
import { MerchOrdersSection } from '@/components/dashboard/merch-orders-section'
import { MerchandiseSection } from '@/components/dashboard/merchandise-section'
import { ScheduleSection } from '@/components/dashboard/schedule-section'
import { TicketOrdersSection } from '@/components/dashboard/ticket-orders-section'
import AccountPage from '@/pages/account-page.tsx'
import AdminPage from '@/pages/admin-page.tsx'
import AuthCallbackPage from '@/pages/auth-callback-page.tsx'
import FaqPage from '@/pages/faq-page.tsx'
import GrimoirePage from '@/pages/grimoire-page.tsx'
import HomePage from '@/pages/home-page.tsx'
import LineupPage from '@/pages/lineup-page.tsx'
import LoginPage from '@/pages/login-page.tsx'
import MerchPage from '@/pages/merch-page.tsx'
import NotFoundPage from '@/pages/not-found-page.tsx'
import RegisterPage from '@/pages/register-page.tsx'
import SettingsPage from '@/pages/settings-page.tsx'
import StagesPage from '@/pages/stages-page.tsx'
import TimetablePage from '@/pages/timetable-page.tsx'
import TicketsPage from '@/pages/tickets-page.tsx'
import VerifyEmailPage from '@/pages/verify-email-page.tsx'
import  TermsAndConditionsPage from './pages/terms-and-conditions-page.tsx'
import ImpressumPage from './pages/impressum-page.tsx'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'lineup', element: <LineupPage /> },
      { path: 'timetable', element: <TimetablePage /> },
      { path: 'stages', element: <StagesPage /> },
      { path: 'merch', element: <MerchPage /> },
      { path: 'tickets', element: <TicketsPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'grimoire', element: <GrimoirePage /> },

      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'auth/verify-email', element: <VerifyEmailPage /> },
      { path: 'auth/callback', element: <AuthCallbackPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'impressum', element: <ImpressumPage /> },
      { path: 'terms-and-conditions', element: <TermsAndConditionsPage /> },

      {
        path: 'account',
        element: (
          <RequireRole>
            <AccountPage />
          </RequireRole>
        ),
      },

      /* The moderator tools, behind a menu down the side. */
      {
        path: 'dashboard',
        element: (
          <RequireRole roles={['MODERATOR', 'ADMIN']}>
            <DashboardShell />
          </RequireRole>
        ),
        children: [
          {
            index: true,
            element: <Navigate to="/dashboard/ticket-orders" replace />,
          },
          { path: 'ticket-orders', element: <TicketOrdersSection /> },
          { path: 'merch-orders', element: <MerchOrdersSection /> },
          { path: 'bands', element: <BandsSection /> },
          { path: 'activities', element: <ActivitiesSection /> },
          { path: 'merchandise', element: <MerchandiseSection /> },
          { path: 'schedule', element: <ScheduleSection /> },
          { path: 'faq', element: <FaqSection /> },
        ],
      },

      /* The admin tools. */
      {
        path: 'admin',
        element: (
          <RequireRole roles={['ADMIN']}>
            <AdminPage />
          </RequireRole>
        ),
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
