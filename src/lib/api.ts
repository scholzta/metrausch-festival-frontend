import { env } from './env.ts'
import { readToken } from './token.ts'

export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly details: unknown

  constructor(
    status: number,
    message: string,
    code = 'UNKNOWN',
    details?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }

  /** The first thing that went wrong, for showing to a person. */
  get reason(): string {
    if (!Array.isArray(this.details) || this.details.length === 0) {
      return this.message
    }

    const first = this.details[0] as { message?: string; path?: unknown[] }

    if (typeof first?.message !== 'string') return this.message

    const field = Array.isArray(first.path) ? first.path.join('.') : ''

    return field ? `${field}: ${first.message}` : first.message
  }
}

interface ErrorBody {
  error?: { code?: string; message?: string; details?: unknown }
}

/**
 * Calls the backend API. The base URL comes from `VITE_API_URL` and defaults
 * to "/api", which the dev server proxies to the backend repo.
 */
export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const token = readToken()

  const response = await fetch(`${env.apiUrl}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  })

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ErrorBody | null
    throw new ApiError(
      response.status,
      body?.error?.message ?? `Request failed with status ${response.status}`,
      body?.error?.code,
      body?.error?.details,
    )
  }

  return (await response.json()) as T
}

export interface Band {
  id: string
  name: string
  genre: string
  description: string | null
  imageUrl: string | null
  spotifyUrl: string | null
  bandcampUrl: string | null
  websiteUrl: string | null
}

export interface ListResponse<T> {
  data: T[]
  meta: { total: number; limit: number; offset: number }
}

/**
 * Turns the address of an image into one the browser can fetch. A path
 * stored by the backend, such as "/uploads/ab12.png", is relative to the
 * API, not to the page, so it is resolved against the API's address.
 */
export function resolveImageUrl(url: string | null | undefined): string | null {
  if (!url) return null
  if (/^https?:\/\//i.test(url)) return url

  const origin = env.apiUrl.startsWith('http')
    ? env.apiUrl.replace(/\/api\/?$/, '')
    : ''

  return `${origin}${url.startsWith('/') ? url : `/${url}`}`
}
