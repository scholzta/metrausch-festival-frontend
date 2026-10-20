import { apiFetch } from './api.ts'
import type { Translations } from './localised.ts'

export interface MerchItem {
  id: string
  name: string
  description: string | null
  /** The description in the other languages. */
  translations?: Translations
  priceCents: number
  imageUrl: string | null
  availableSizes: string[]
  availableColors: string[]
  isActive: boolean
}

export interface MerchItemWithCounts extends MerchItem {
  _count: { orderItems: number }
}

export interface OrderLine {
  id: string
  merchId: string
  selectedSize: string | null
  selectedColor: string | null
  quantity: number
  pickupStatus: 'PENDING' | 'COLLECTED' | 'CANCELLED'
  collectedAt: string | null
  merch: MerchItem
}

export interface Order {
  id: string
  totalCents: number
  createdAt: string
  merchItems: OrderLine[]
  user?: { id: string; fullName: string; email: string }
}

export async function fetchMerch(): Promise<MerchItem[]> {
  const response = await apiFetch<{ data: MerchItem[] }>('/merch')
  return response.data
}

export async function fetchStaffMerch(): Promise<MerchItemWithCounts[]> {
  const response = await apiFetch<{ data: MerchItemWithCounts[] }>(
    '/staff/merch',
  )
  return response.data
}

export async function createMerch(input: {
  name: string
  description?: string
  translations?: Record<string, Record<string, string>>
  priceCents: number
  imageUrl?: string
  availableSizes: string[]
  availableColors: string[]
  isActive: boolean
}): Promise<MerchItem> {
  const response = await apiFetch<{ data: MerchItem }>('/staff/merch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.data
}

export async function updateMerch(
  id: string,
  input: Partial<{
    name: string
    description?: string
    translations?: Record<string, Record<string, string>>
    priceCents: number
    imageUrl?: string
    availableSizes: string[]
    availableColors: string[]
    isActive: boolean
  }>,
): Promise<MerchItem> {
  const response = await apiFetch<{ data: MerchItem }>(`/staff/merch/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.data
}

export async function placeOrder(
  items: {
    merchId: string
    quantity: number
    selectedSize?: string
    selectedColor?: string
  }[],
): Promise<Order> {
  const response = await apiFetch<{ data: Order }>('/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
  })
  return response.data
}

export async function fetchMyOrders(): Promise<Order[]> {
  const response = await apiFetch<{ data: Order[] }>('/orders')
  return response.data
}

export async function fetchStaffOrders(): Promise<Order[]> {
  const response = await apiFetch<{ data: Order[] }>('/staff/orders')
  return response.data
}

export async function setPickupStatus(
  orderItemId: string,
  pickupStatus: 'PENDING' | 'COLLECTED' | 'CANCELLED',
): Promise<OrderLine> {
  const response = await apiFetch<{ data: OrderLine }>(
    `/staff/order-items/${orderItemId}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pickupStatus }),
    },
  )
  return response.data
}

export function formatPrice(cents: number, locale = 'de-DE'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
  }).format(cents / 100)
}
