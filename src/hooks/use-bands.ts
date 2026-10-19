import { useEffect, useState } from 'react'

import { apiFetch, type Band, type ListResponse } from '@/lib/api.ts'

interface BandsState {
  bands: Band[]
  total: number
  loading: boolean
  error: string | null
}

/** Loads the festival lineup from the backend. */
export function useBands(limit = 12): BandsState {
  const [state, setState] = useState<BandsState>({
    bands: [],
    total: 0,
    loading: true,
    error: null,
  })

  useEffect(() => {
    let cancelled = false

    apiFetch<ListResponse<Band>>(`/bands?limit=${limit}`)
      .then((response) => {
        if (cancelled) return
        setState({
          bands: response.data,
          total: response.meta.total,
          loading: false,
          error: null,
        })
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setState({
          bands: [],
          total: 0,
          loading: false,
          error:
            error instanceof Error
              ? error.message
              : 'The scrolls could not be read',
        })
      })

    return () => {
      cancelled = true
    }
  }, [limit])

  return state
}
