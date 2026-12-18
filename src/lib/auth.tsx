import { createContext, useContext, useState, type ReactNode } from 'react';

/**
 * Demo authentication.
 *
 * There is no backend yet, so sign-in is resolved on the client against the
 * account formats used at the school:
 *   - students sign in with their index number (SAC/2016/0472) or school email
 *   - staff sign in with their staff ID (T-0142, S-0004) or staff email
 * Replace `resolveAccount` with a call to the real identity service.
 */

export type Portal = 'student' | 'staff';

export interface Session {
  id: string;
  portal: Portal;
  name: string;
}

const KEY = 'lumina.session';

export function resolveAccount(id: string): Session | null {
  const v = id.trim();
  if (!v) return null;
  if (/^SAC\/\d{4}\/\d{3,4}$/i.test(v) || /@student\./i.test(v)) {
    return { id: v.toUpperCase(), portal: 'student', name: 'Kavindu Perera' };
  }
  if (/^[TS]-\d{3,4}$/i.test(v) || /@(staff\.)?staloysius\./i.test(v)) {
    return { id: v.toUpperCase(), portal: 'staff', name: 'Ruwan Jayasekara' };
  }
  return null;
}

function load(): Session | null {
  const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
  try {
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

interface AuthValue {
  session: Session | null;
  signIn: (id: string, password: string, remember: boolean) => { ok: true; session: Session } | { ok: false; error: string };
  signOut: () => void;
}

const AuthContext = createContext<AuthValue>(null as unknown as AuthValue);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(load);

  const signIn: AuthValue['signIn'] = (id, password, remember) => {
    const s = resolveAccount(id);
    if (!s) return { ok: false, error: 'We don’t recognise that index number or staff ID.' };
    if (password.length < 6) return { ok: false, error: 'Your password should be at least 6 characters.' };
    (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(s));
    setSession(s);
    return { ok: true, session: s };
  };

  const signOut = () => {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    setSession(null);
  };

  return <AuthContext.Provider value={{ session, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
