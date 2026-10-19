/**
 * Typed access to the public environment variables.
 *
 * Only variables prefixed with `VITE_` are exposed to the browser, so never
 * put secrets in here — anything here ends up in the client bundle.
 */
export const env = {
  /** Base URL of the backend API. "/api" is proxied by the Vite dev server. */
  apiUrl: import.meta.env.VITE_API_URL ?? '/api',
  /** Name of the application, used in titles and headers. */
  appName: import.meta.env.VITE_APP_NAME ?? 'Metrausch Festival',
  /** True while running the dev server. */
  isDev: import.meta.env.DEV,
  /** True in a production build. */
  isProd: import.meta.env.PROD,
} as const

export type Env = typeof env
