import { apiFetch } from './api.ts'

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
  isCheckedIn: boolean
  checkedInAt: string | null
  createdAt: string
  /** False while the guest details are still missing. */
  complete: boolean
}

export interface StaffTicket extends Ticket {
  user: { id: string; fullName: string; email: string }
}

export const DAY_NAMES = ['Thursday', 'Friday', 'Saturday', 'Sunday']

/** The days a ticket covers, as words. */
export function daysLabel(validDays: number[]): string {
  if (validDays.length === 0) return 'No days of your own'
  if (validDays.length === 4) return 'Every day'

  return validDays.map((day) => DAY_NAMES[day] ?? '').join(' & ')
}

export async function fetchTicketKinds(): Promise<TicketKind[]> {
  const response = await apiFetch<{ data: TicketKind[] }>('/tickets/kinds')
  return response.data
}

export async function purchaseTickets(
  kindId: string,
  quantity: number,
): Promise<{ tickets: Ticket[] }> {
  const response = await apiFetch<{ data: { tickets: Ticket[] } }>(
    '/tickets/purchase',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kindId, quantity }),
    },
  )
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
