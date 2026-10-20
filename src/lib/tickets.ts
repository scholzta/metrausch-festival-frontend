import type { TFunction } from 'i18next'

import { apiFetch } from './api.ts'
import { dayName } from './festival.ts'

export interface TicketKind {
  id: string
  slug: string
  name: string
  description: string | null
  priceCents: number
  /** The days it covers, counted from Thursday. */
  validDays: number[]
  isActive: boolean
}

export interface StaffTicketKind extends TicketKind {
  _count?: { tickets: number }
}

export interface Ticket {
  id: string
  code: string
  kind: { id: string; name: string; validDays: number[] }
  guestName: string | null
  guestBirthdate: string | null
  /** True when the guest is too young for the festival. */
  underAge: boolean
  /** Whether the money has been taken. */
  isPaid: boolean
  paidAt: string | null
  /** Whether the guest has been through the gate. */
  isUsed: boolean
  usedAt: string | null
  createdAt: string
  /** False while the guest details are still missing. */
  complete: boolean
}

export interface StaffTicket extends Ticket {
  user: { id: string; fullName: string; email: string }
}

/** The days a ticket covers, as words. */
export function daysLabel(validDays: number[], t: TFunction): string {
  if (validDays.length === 0) return t('tickets.noDayOfItsOwn')
  if (validDays.length === 4) return t('tickets.everyDay')

  return validDays
    .map((day) => dayName(day, t))
    .filter(Boolean)
    .join(' & ')
}

export async function fetchTicketKinds(): Promise<TicketKind[]> {
  const response = await apiFetch<{ data: TicketKind[] }>('/tickets/kinds')
  return response.data
}

/**
 * The last step: the tickets have been chosen and named, and are now bought.
 */
export async function checkoutTickets(
  items: { kindId: string; guestName: string; guestBirthdate: string }[],
): Promise<{ orderId: string; totalCents: number; tickets: Ticket[] }> {
  const response = await apiFetch<{
    data: { orderId: string; totalCents: number; tickets: Ticket[] }
  }>('/tickets/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
  })
  return response.data
}

export async function fetchMyTickets(): Promise<Ticket[]> {
  const response = await apiFetch<{ data: Ticket[] }>('/tickets/mine')
  return response.data
}

/** Step two: says who the ticket is for. */
export async function setTicketGuest(
  id: string,
  guestName: string,
  guestBirthdate: string,
): Promise<Ticket> {
  const response = await apiFetch<{ data: Ticket }>(`/tickets/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ guestName, guestBirthdate }),
  })
  return response.data
}

export async function fetchStaffTicketKinds(): Promise<StaffTicketKind[]> {
  const response = await apiFetch<{ data: StaffTicketKind[] }>(
    '/staff/ticket-kinds',
  )
  return response.data
}

export async function createTicketKind(input: {
  name: string
  description?: string
  priceCents: number
  validDays: number[]
  isActive: boolean
}): Promise<TicketKind> {
  const response = await apiFetch<{ data: TicketKind }>('/staff/ticket-kinds', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.data
}

export async function updateTicketKind(
  id: string,
  input: Partial<{
    name: string
    description?: string
    priceCents: number
    validDays: number[]
    isActive: boolean
  }>,
): Promise<TicketKind> {
  const response = await apiFetch<{ data: TicketKind }>(
    `/staff/ticket-kinds/${id}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    },
  )
  return response.data
}

export async function fetchStaffTickets(): Promise<StaffTicket[]> {
  const response = await apiFetch<{ data: StaffTicket[] }>('/staff/tickets')
  return response.data
}

export async function lookupTicket(code: string): Promise<StaffTicket> {
  const response = await apiFetch<{ data: StaffTicket }>(
    `/staff/tickets/lookup?code=${encodeURIComponent(code)}`,
  )
  return response.data
}

export async function checkInTicket(id: string): Promise<Ticket> {
  const response = await apiFetch<{ data: Ticket }>(
    `/staff/tickets/${id}/check-in`,
    { method: 'POST' },
  )
  return response.data
}

/** Ticks a ticket off at the gate: paid for, and used. */
export async function setTicketFlags(
  id: string,
  flags: { isPaid?: boolean; isUsed?: boolean },
): Promise<Ticket> {
  const response = await apiFetch<{ data: Ticket }>(`/staff/tickets/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(flags),
  })
  return response.data
}

export interface TicketOrder {
  id: string
  totalCents: number
  createdAt: string
  buyer: { id: string; fullName: string; email: string }
  tickets: {
    id: string
    code: string
    guestName: string | null
    guestBirthdate: string | null
    underAge: boolean
    isPaid: boolean
    isUsed: boolean
    kind: { id: string; name: string }
  }[]
}

export interface MerchOrder {
  id: string
  totalCents: number
  createdAt: string
  buyer: { id: string; fullName: string; email: string }
  items: {
    id: string
    quantity: number
    selectedSize: string | null
    selectedColor: string | null
    isPaid: boolean
    pickupStatus: 'PENDING' | 'COLLECTED' | 'CANCELLED'
    merch: { id: string; name: string; priceCents: number }
  }[]
}

export async function fetchTicketOrders(): Promise<TicketOrder[]> {
  const response = await apiFetch<{ data: TicketOrder[] }>(
    '/staff/ticket-orders',
  )
  return response.data
}

export async function fetchMerchOrders(): Promise<MerchOrder[]> {
  const response = await apiFetch<{ data: MerchOrder[] }>('/staff/merch-orders')
  return response.data
}

/** Ticks a line of a merch order: paid for, and handed over. */
export async function setMerchItemFlags(
  id: string,
  flags: {
    isPaid?: boolean
    pickupStatus?: 'PENDING' | 'COLLECTED' | 'CANCELLED'
  },
): Promise<MerchOrder['items'][number]> {
  const response = await apiFetch<{ data: MerchOrder['items'][number] }>(
    `/staff/merch-items/${id}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(flags),
    },
  )
  return response.data
}
