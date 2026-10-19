import { useMemo } from 'react'

import { useApi } from './use-api.ts'
import type { Band, ListResponse } from '@/lib/api.ts'

interface BandsResult {
  bands: Band[]
  total: number
  loading: boolean
  error: string | null
}

/** Loads the festival lineup from the backend. */
export function useBands(limit = 100): BandsResult {
  const { data, loading, error } = useApi<ListResponse<Band>>(
    `/bands?limit=${limit}`,
  )

  return useMemo(
    () => ({
      bands: data?.data ?? [],
      total: data?.meta.total ?? 0,
      loading,
      error,
    }),
    [data, loading, error],
  )
}
