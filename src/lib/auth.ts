import { apiFetch } from './api.ts'
import { clearToken, readToken, writeToken } from './token.ts'

export type Role = 'USER' | 'MODERATOR' | 'ADMIN'

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: Role
  createdAt: string
}

export interface AuthResponse {
  user: AuthUser
  token: string
}

export interface RegisterResponse {
  user: AuthUser
  message: string
}

export { clearToken, readToken, writeToken }

export async function register(input: {
  email: string
  password: string
  fullName: string
}): Promise<RegisterResponse> {
  const response = await apiFetch<{ data: RegisterResponse }>(
    '/auth/register',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    },
  )

  return response.data
}

export async function verifyEmail(token: string): Promise<string> {
  const response = await apiFetch<{ data: { message: string } }>(
    '/auth/verify-email',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    },
  )

  return response.data.message
}

export async function login(input: {
  email: string
  password: string
}): Promise<AuthResponse> {
  const response = await apiFetch<{ data: AuthResponse }>('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })

  writeToken(response.data.token)
  return response.data
}

export async function resendVerificationEmail(
  email: string,
): Promise<string> {
  const response = await apiFetch<{ data: { message: string } }>(
    '/auth/resend-verification',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    },
  )

  return response.data.message
}

export async function logout(): Promise<void> {
  try {
    await apiFetch('/auth/logout', { method: 'POST' })
  } finally {
    clearToken()
  }
}

export async function fetchMe(): Promise<AuthUser> {
  const response = await apiFetch<{ data: AuthUser }>('/auth/me')
  return response.data
}

/** Whether Google sign-in is available on the server. */
export async function fetchProviders(): Promise<{ google: boolean }> {
  const response = await apiFetch<{ data: { google: boolean } }>(
    '/auth/providers',
  )
  return response.data
}

/** Where the browser goes to start a Google sign-in. */
export function googleSignInUrl(): string {
  return '/api/auth/google'
}

/** True when the user holds one of the given roles. */
export function hasRole(user: AuthUser | null, ...roles: Role[]): boolean {
  if (!user) return false
  return roles.includes(user.role)
}

/** True when the user is an admin or a moderator. */
export function isStaff(user: AuthUser | null): boolean {
  return hasRole(user, 'ADMIN', 'MODERATOR')
}
