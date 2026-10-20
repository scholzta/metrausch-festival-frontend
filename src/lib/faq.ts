import { apiFetch } from './api.ts'
import type { Translations } from './localised.ts'

export interface FaqItem {
  id: string
  question: string
  answer: string
  /** The question and the answer in the other languages. */
  translations?: Translations
  position: number
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

/** The questions as the site shows them. */
export async function fetchFaq(): Promise<FaqItem[]> {
  const response = await apiFetch<{ data: FaqItem[] }>('/faq')
  return response.data
}

/** Every question, for the staff. */
export async function fetchAllFaq(): Promise<FaqItem[]> {
  const response = await apiFetch<{ data: FaqItem[] }>('/faq/all')
  return response.data
}

export async function createFaq(input: {
  question: string
  answer: string
  isPublished: boolean
  translations?: Record<string, Record<string, string>>
}): Promise<FaqItem> {
  const response = await apiFetch<{ data: FaqItem }>('/faq', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.data
}

export async function updateFaq(
  id: string,
  input: Partial<{
    question: string
    answer: string
    isPublished: boolean
    translations: Record<string, Record<string, string>>
  }>,
): Promise<FaqItem> {
  const response = await apiFetch<{ data: FaqItem }>(`/faq/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.data
}

export async function deleteFaq(id: string): Promise<void> {
  await apiFetch(`/faq/${id}`, { method: 'DELETE' })
}

/** Puts the questions in a new order, from first to last. */
export async function reorderFaq(ids: string[]): Promise<FaqItem[]> {
  const response = await apiFetch<{ data: FaqItem[] }>('/faq/order', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ids }),
  })
  return response.data
}
