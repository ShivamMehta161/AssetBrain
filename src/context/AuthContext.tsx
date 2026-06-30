import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { AuthUser, RoleId } from "../types";
import { ROLE_MAP } from "../data/roles";

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  loginAs: (role: RoleId) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "iki-auth-role";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as RoleId | null;
    if (saved && ROLE_MAP[saved]) {
      const def = ROLE_MAP[saved];
      setUser({ role: saved, title: def.title, handle: `${def.initials}-${def.id}` });
    }
    setIsLoading(false);
  }, []);

  const loginAs = useCallback((role: RoleId) => {
    const def = ROLE_MAP[role];
    if (!def) return;
    localStorage.setItem(STORAGE_KEY, role);
    setUser({ role, title: def.title, handle: `${def.initials}-${def.id}` });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, loginAs, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
