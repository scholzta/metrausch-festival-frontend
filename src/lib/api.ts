import type { TFunction } from 'i18next'

import { env } from './env.ts'
import type { Translations } from './localised.ts'
import { readToken } from './token.ts'

/**
 * The messages the backend sends, and the key each one is written under.
 *
 * The backend speaks one language; these keys let the site show the
 * message in the language on show. A message that is not listed here is
 * shown as it comes.
 */
const API_MESSAGE_KEYS: Record<string, string> = {
  // The account
  'An account with that email already exists': 'errors.emailTaken',
  'That email and password do not match': 'errors.invalidCredentials',
  'Use at least 10 characters': 'errors.passwordTooShort',
  'That password is unreasonably long': 'errors.passwordTooLong',
  'Could not read the Google profile': 'errors.googleProfile',
  'Google did not return an email address': 'errors.googleNoEmail',

  // The bill
  'That band is not on the bill': 'errors.bandNotFound',
  'That activity is not on the bill': 'errors.activityNotFound',
  'A band needs a name': 'errors.bandNeedsName',
  'A band needs a genre': 'errors.bandNeedsGenre',
  'An activity needs a title': 'errors.activityNeedsTitle',

  // The stall
  'That item is not on the stall': 'errors.itemNotFound',
  'The item needs a name': 'errors.itemNeedsName',
  'The price cannot be negative': 'errors.priceNotNegative',
  'A basket with nothing in it is not an order': 'errors.emptyBasket',
  'That order line does not exist': 'errors.orderLineNotFound',

  // The gate
  'That ticket does not exist': 'errors.ticketNotFound',
  'That ticket is not yours': 'errors.ticketNotYours',
  'That kind of ticket is not on sale': 'errors.kindNotOnSale',
  'No ticket answers to that code': 'errors.noTicketWithCode',
  'Who is this ticket for?': 'errors.whoIsThisTicketFor',
  'A ticket needs a name': 'errors.ticketNeedsName',
  'Every ticket needs a name': 'errors.everyTicketNeedsName',

  // The timetable
  'That slot is not on the timetable': 'errors.slotNotFound',

  // The codex
  'That question is not in the list': 'errors.questionNotFound',
  'One of those questions no longer exists': 'errors.questionGone',
  'A question is needed': 'errors.questionNeeded',
  'An answer is needed': 'errors.answerNeeded',

  // The pictures
  'No image was sent': 'errors.noImageSent',
}

/** The name of a field in a form, in the language on show. */
const API_FIELD_KEYS: Record<string, string> = {
  email: 'auth.email',
  password: 'auth.password',
  fullName: 'auth.name',
  name: 'common.name',
  question: 'dashboard.faq.questionLabel',
  answer: 'dashboard.faq.answerLabel',
  description: 'common.description',
  priceCents: 'common.price',
  quantity: 'common.quantity',
  guestName: 'tickets.guestName',
  guestBirthdate: 'tickets.birthdate',
  imageUrl: 'imagePicker.addressLabel',
}

/** A message from the backend, in the language on show. */
export function translateApiMessage(message: string, t: TFunction): string {
  const key = API_MESSAGE_KEYS[message]
  return key ? t(key) : message
}

/** The name of a field in a form, in the language on show. */
function translateApiField(field: string, t: TFunction): string {
  const key = API_FIELD_KEYS[field]
  return key ? t(key) : field
}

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
    const { field, message } = this.firstProblem()
    return field ? `${field}: ${message}` : message
  }

  /** The same, in the language on show. */
  reasonIn(t: TFunction): string {
    const { field, message } = this.firstProblem()
    const shown = translateApiMessage(message, t)
    return field ? `${translateApiField(field, t)}: ${shown}` : shown
  }

  private firstProblem(): { field: string; message: string } {
    if (!Array.isArray(this.details) || this.details.length === 0) {
      return { field: '', message: this.message }
    }

    const first = this.details[0] as { message?: string; path?: unknown[] }

    if (typeof first?.message !== 'string') {
      return { field: '', message: this.message }
    }

    const field = Array.isArray(first.path) ? first.path.join('.') : ''

    return { field, message: first.message }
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
  /** The description in the other languages. */
  translations?: Translations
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
