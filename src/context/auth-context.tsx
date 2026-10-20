import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import {
  fetchMe,
  fetchProviders,
  hasRole as userHasRole,
  isStaff as userIsStaff,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest,
  clearToken,
  readToken,
  writeToken,
  type AuthUser,
  type Role,
} from '@/lib/auth.ts'

interface AuthContextValue {
  user: AuthUser | null
  /** True while the session is being restored from a stored token. */
  loading: boolean
  /** Set when Google sign-in is available on the server. */
  googleEnabled: boolean
  login: (input: { email: string; password: string }) => Promise<AuthUser>
  register: (input: {
    email: string
    password: string
    fullName: string
  }) => Promise<AuthUser>
  logout: () => Promise<void>
  /** Signs in with a token handed over by the Google callback. */
  adoptToken: (token: string) => Promise<AuthUser>
  hasRole: (...roles: Role[]) => boolean
  isStaff: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  // A stored token means there is a session to restore, so we are busy
  // until it comes back. No token means there is nothing to wait for.
  const [loading, setLoading] = useState(() => Boolean(readToken()))
  const [googleEnabled, setGoogleEnabled] = useState(false)

  // Restore the session on load, if there is a token to restore it from.
  useEffect(() => {
    let cancelled = false

    fetchProviders()
      .then((providers) => {
        if (!cancelled) setGoogleEnabled(providers.google)
      })
      .catch(() => {
        // The server is down; the Google button simply stays hidden.
      })

    if (!readToken()) {
      return () => {
        cancelled = true
      }
    }

    fetchMe()
      .then((me) => {
        if (!cancelled) setUser(me)
      })
      .catch(() => {
        // The token has expired or been revoked.
        clearToken()
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(
    async (input: { email: string; password: string }) => {
      const result = await loginRequest(input)
      setUser(result.user)
      return result.user
    },
    [],
  )

  const register = useCallback(
    async (input: { email: string; password: string; fullName: string }) => {
      const result = await registerRequest(input)
      setUser(result.user)
      return result.user
    },
    [],
  )

  const logout = useCallback(async () => {
    await logoutRequest()
    setUser(null)
  }, [])

  const adoptToken = useCallback(async (token: string) => {
    writeToken(token)
    const me = await fetchMe()
    setUser(me)
    return me
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      googleEnabled,
      login,
      register,
      logout,
      adoptToken,
      hasRole: (...roles: Role[]) => userHasRole(user, ...roles),
      isStaff: userIsStaff(user),
    }),
    [user, loading, googleEnabled, login, register, logout, adoptToken],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }

  return context
}
