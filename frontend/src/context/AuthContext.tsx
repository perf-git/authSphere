import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { clearToken, getRemember, getToken, setToken } from "../lib/authStorage";

export type User = {
  id: number;
  full_name: string;
  username: string;
  gmail: string;
  created_at?: string;
};

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  isAuthed: boolean;
  login: (payload: { gmail: string; password: string; rememberMe: boolean }) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  async function refreshProfile() {
    const token = getToken();
    if (!token) {
      setUser(null);
      return;
    }
    const { data } = await api.get("/api/auth/profile");
    setUser(data.user);
  }

  async function login(payload: { gmail: string; password: string; rememberMe: boolean }) {
    const { data } = await api.post("/api/auth/login", payload);
    setToken(data.token, payload.rememberMe);
    setUser(data.user);
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  useEffect(() => {
    (async () => {
      try {
        await refreshProfile();
      } catch {
        clearToken();
      } finally {
        setIsLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthed: !!user && !!getToken(),
      login,
      logout,
      refreshProfile,
    }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function useRememberDefault() {
  const [remember, setRememberState] = useState(getRemember());
  return { remember, setRemember: setRememberState };
}

