/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the backend API. Defaults to "/api" (proxied in dev). */
  readonly VITE_API_URL?: string
  /** Dev-server proxy target for /api requests. */
  readonly VITE_PROXY_TARGET?: string
  /** Public name of the site. */
  readonly VITE_APP_NAME?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
