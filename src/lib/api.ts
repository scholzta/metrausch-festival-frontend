import { env } from './env.ts'
import { readToken } from './token.ts'

export class ApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, message: string, code = 'UNKNOWN') {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

interface ErrorBody {
  error?: { code?: string; message?: string }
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
