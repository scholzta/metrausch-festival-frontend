import { useCallback, useEffect, useState } from 'react'

import { apiFetch } from '@/lib/api.ts'

interface ApiResult<T> {
  path: string
  data: T | null
  error: string | null
}

interface ApiState<T> {
  data: T | null
  loading: boolean
  error: string | null
  /** Fetches the same path again. */
  reload: () => void
}

/**
 * Fetches JSON from the backend and tracks the request state.
 *
 * The result is tagged with the path it belongs to, so a response for an
 * earlier path can never be mistaken for the current one. The request is
 * aborted if the path changes or the component unmounts first.
 */
export function useApi<T>(path: string): ApiState<T> {
  const [result, setResult] = useState<ApiResult<T> | null>(null)
  const [attempt, setAttempt] = useState(0)

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  useEffect(() => {
    const controller = new AbortController()

    apiFetch<T>(path, { signal: controller.signal })
      .then((data) => {
        setResult({ path, data, error: null })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setResult({
          path,
          data: null,
          error:
            error instanceof Error
              ? error.message
              : 'The scrolls could not be read',
        })
      })

    return () => controller.abort()
  }, [path, attempt])

  if (!result || result.path !== path) {
    return { data: null, loading: true, error: null, reload }
  }

  return {
    data: result.data,
    loading: false,
    error: result.error,
    reload,
  }
}
