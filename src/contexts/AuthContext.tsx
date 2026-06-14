import type { ReactNode } from 'react';
import { createContext, useContext, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

type AuthContextValue = {
  isAuthenticated: boolean;
  userEmail: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem('diagapp:user'));

  async function signIn(email: string, password: string) {
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    }
    localStorage.setItem('diagapp:user', email);
    setUserEmail(email);
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    localStorage.removeItem('diagapp:user');
    setUserEmail(null);
  }

  const value = useMemo(
    () => ({ isAuthenticated: Boolean(userEmail), userEmail, signIn, signOut }),
    [userEmail],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
