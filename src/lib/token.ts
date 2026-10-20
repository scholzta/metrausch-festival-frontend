/**
 * Where the session token is kept between visits.
 *
 * Kept in its own module so the API client and the auth module can both
 * reach it without importing each other.
 */
const TOKEN_KEY = 'metrausch.token'

export function readToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function writeToken(token: string): void {
  try {
    window.localStorage.setItem(TOKEN_KEY, token)
  } catch {
    // Private browsing and blocked storage both end up here; the session
    // simply does not survive a reload.
  }
}

export function clearToken(): void {
  try {
    window.localStorage.removeItem(TOKEN_KEY)
  } catch {
    // Nothing to do.
  }
}
