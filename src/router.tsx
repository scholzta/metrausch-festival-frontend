import { createBrowserRouter } from 'react-router'

import { RootLayout } from '@/components/layout/root-layout'
import GrimoirePage from '@/pages/grimoire-page.tsx'
import HomePage from '@/pages/home-page.tsx'
import LineupPage from '@/pages/lineup-page.tsx'
import MerchPage from '@/pages/merch-page.tsx'
import NotFoundPage from '@/pages/not-found-page.tsx'
import StagesPage from '@/pages/stages-page.tsx'
import TimetablePage from '@/pages/timetable-page.tsx'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'lineup', element: <LineupPage /> },
      { path: 'timetable', element: <TimetablePage /> },
      { path: 'stages', element: <StagesPage /> },
      { path: 'merch', element: <MerchPage /> },
      { path: 'grimoire', element: <GrimoirePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
