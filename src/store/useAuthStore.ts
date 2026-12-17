import { useCallback, useEffect, useState } from 'react';
import type { UserAccount } from '../types/curriculum';

const AUTH_TOKEN_KEY = 'fpt_study_auth_token_v1';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  major?: string;
  currentSemesterId?: string;
}

export interface GoogleLoginPayload {
  email: string;
  name: string;
  googleSub?: string;
  idToken?: string;
}

export interface AuthActionResult {
  ok: boolean;
  user?: UserAccount;
  error?: string;
}

function readStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

function writeStoredToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (token) {
      window.localStorage.setItem(AUTH_TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function useAuthStore() {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [token, setToken] = useState<string | null>(() => readStoredToken());
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(() => Boolean(readStoredToken()));
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = readStoredToken();
    if (!savedToken) {
      setIsAuthLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', {
          headers: { Authorization: `Bearer ${savedToken}` },
        });
        if (!res.ok) {
          if (!cancelled) {
            writeStoredToken(null);
            setToken(null);
            setUser(null);
          }
          return;
        }
        const json = (await res.json()) as { ok?: boolean; user?: UserAccount };
        if (!cancelled && json.ok && json.user) {
          setUser(json.user);
          setToken(savedToken);
        } else if (!cancelled) {
          writeStoredToken(null);
          setToken(null);
          setUser(null);
        }
      } catch {
        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setIsAuthLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const clearError = useCallback(() => {
    setAuthError(null);
  }, []);

  const handleAuthResponse = useCallback(
    async (endpoint: string, payload: unknown): Promise<AuthActionResult> => {
      setAuthError(null);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const json = (await res.json()) as {
          ok?: boolean;
          token?: string;
          user?: UserAccount;
          error?: string;
        };
        if (!res.ok || !json.ok || !json.token || !json.user) {
          const message = json.error || 'Xác thực không thành công / Authentication failed.';
          setAuthError(message);
          return { ok: false, error: message };
        }
        writeStoredToken(json.token);
        setToken(json.token);
        setUser(json.user);
        return { ok: true, user: json.user };
      } catch {
        const message = 'Không thể kết nối máy chủ xác thực / Unable to reach auth server.';
        setAuthError(message);
        return { ok: false, error: message };
      }
    },
    []
  );

  const login = useCallback(
    (payload: LoginPayload) => handleAuthResponse('/api/auth/login', payload),
    [handleAuthResponse]
  );

  const register = useCallback(
    (payload: RegisterPayload) => handleAuthResponse('/api/auth/register', payload),
    [handleAuthResponse]
  );

  const loginWithGoogle = useCallback(
    (payload: GoogleLoginPayload) => handleAuthResponse('/api/auth/google', payload),
    [handleAuthResponse]
  );

  const logout = useCallback(async () => {
    const currentToken = token ?? readStoredToken();
    writeStoredToken(null);
    setToken(null);
    setUser(null);
    setAuthError(null);
    if (currentToken) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${currentToken}` },
        });
      } catch {
        // ignore network error on logout
      }
    }
  }, [token]);

  return {
    user,
    token,
    isAuthLoading,
    authError,
    clearError,
    login,
    register,
    loginWithGoogle,
    logout,
  };
}
