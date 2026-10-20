import { createBrowserRouter } from 'react-router'

import { RequireRole } from '@/components/auth/require-role.tsx'
import { RootLayout } from '@/components/layout/root-layout.tsx'
import AccountPage from '@/pages/account-page.tsx'
import AdminPage from '@/pages/admin-page.tsx'
import AuthCallbackPage from '@/pages/auth-callback-page.tsx'
import GrimoirePage from '@/pages/grimoire-page.tsx'
import HomePage from '@/pages/home-page.tsx'
import LineupPage from '@/pages/lineup-page.tsx'
import LoginPage from '@/pages/login-page.tsx'
import MerchAdminPage from '@/pages/merch-admin-page.tsx'
import MerchPage from '@/pages/merch-page.tsx'
import ModerationPage from '@/pages/moderation-page.tsx'
import NotFoundPage from '@/pages/not-found-page.tsx'
import ProgrammePage from '@/pages/programme-page.tsx'
import RegisterPage from '@/pages/register-page.tsx'
import SchedulePage from '@/pages/schedule-page.tsx'
import StagesPage from '@/pages/stages-page.tsx'
import TimetablePage from '@/pages/timetable-page.tsx'
import TicketsAdminPage from '@/pages/tickets-admin-page.tsx'
import TicketsPage from '@/pages/tickets-page.tsx'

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
      { path: 'grimoire', element: <GrimoirePage /> },

      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'auth/callback', element: <AuthCallbackPage /> },

      {
        path: 'account',
        element: (
          <RequireRole>
            <AccountPage />
          </RequireRole>
        ),
      },
      {
        path: 'moderation',
        element: (
          <RequireRole roles={['MODERATOR', 'ADMIN']}>
            <ModerationPage />
          </RequireRole>
        ),
      },
      {
        path: 'moderation/programme',
        element: (
          <RequireRole roles={['MODERATOR', 'ADMIN']}>
            <ProgrammePage />
          </RequireRole>
        ),
      },
      {
        path: 'moderation/schedule',
        element: (
          <RequireRole roles={['MODERATOR', 'ADMIN']}>
            <SchedulePage />
          </RequireRole>
        ),
      },
      {
        path: 'moderation/merch',
        element: (
          <RequireRole roles={['MODERATOR', 'ADMIN']}>
            <MerchAdminPage />
          </RequireRole>
        ),
      },
      {
        path: 'moderation/tickets',
        element: (
          <RequireRole roles={['MODERATOR', 'ADMIN']}>
            <TicketsAdminPage />
          </RequireRole>
        ),
      },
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
