import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { setUnauthorizedHandler } from '~/services/api';
import { authService } from '~/services/auth.service';
import type { SignInInput, SignUpInput, User } from '~/types/auth';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

export type AuthContextValue = {
  user: User | null;
  status: AuthStatus;
  signIn: (input: SignInInput) => Promise<void>;
  signUp: (input: SignUpInput) => Promise<void>;
  signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

/**
 * Holds the signed-in user. The session itself lives in an HTTP-only cookie,
 * so this only mirrors who is signed in and reacts when the API reports the
 * session expired.
 */
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');

  const clearSession = useCallback(() => {
    setUser(null);
    setStatus('unauthenticated');
  }, []);

  useEffect(() => {
    let isActive = true;

    authService
      .getSession()
      .then((session) => {
        if (!isActive) return;

        setUser(session?.user ?? null);
        setStatus(session ? 'authenticated' : 'unauthenticated');
      })
      .catch(() => {
        if (isActive) clearSession();
      });

    return () => {
      isActive = false;
    };
  }, [clearSession]);

  useEffect(() => {
    setUnauthorizedHandler(clearSession);

    return () => setUnauthorizedHandler(null);
  }, [clearSession]);

  const signIn = useCallback(async (input: SignInInput) => {
    const signedIn = await authService.signIn(input);

    setUser(signedIn);
    setStatus('authenticated');
  }, []);

  const signUp = useCallback(async (input: SignUpInput) => {
    const signedUp = await authService.signUp(input);

    setUser(signedUp);
    setStatus('authenticated');
  }, []);

  const signOut = useCallback(async () => {
    try {
      await authService.signOut();
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, signIn, signUp, signOut }),
    [user, status, signIn, signUp, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
