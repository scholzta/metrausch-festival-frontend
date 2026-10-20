import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AuthProvider } from '@/context/auth-context.tsx'
import { BasketProvider } from '@/context/basket-context.tsx'
import { router } from '@/router.tsx'

// The translations are set up before anything is drawn, so no page ever
// shows a bare key.
import '@/i18n'

import './index.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <AuthProvider>
      <BasketProvider>
        <TooltipProvider>
          <RouterProvider router={router} />
          <Toaster />
        </TooltipProvider>
      </BasketProvider>
    </AuthProvider>
  </StrictMode>,
)
