import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clearAuth, loadAuth, onLogout, saveAuth } from "../../services/storage";
import { socket } from "../../services/socket";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const existing = loadAuth();
    if (existing) {
      setToken(existing.token);
      setUser(existing.user);
      
      if (existing.user) {
        socket.auth = { token: existing.token };
        socket.connect();
        socket.emit("join-user", existing.user.id);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    const off = onLogout(() => {
      setToken(null);
      setUser(null);
      socket.disconnect();
    });

    const onStorage = (e) => {
      if (e.key && e.key !== "ttm_auth_v1") return;
      const next = loadAuth();
      setToken(next?.token || null);
      setUser(next?.user || null);
    };
    window.addEventListener("storage", onStorage);

    return () => {
      off();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const value = useMemo(
    () => ({
      ready,
      token,
      user,
      isAuthenticated: Boolean(token),
      setSession: ({ token: newToken, user: newUser }) => {
        setToken(newToken);
        setUser(newUser);
        saveAuth({ token: newToken, user: newUser });
        
        socket.auth = { token: newToken };
        socket.connect();
        if (newUser) socket.emit("join-user", newUser.id);
      },
      logout: () => {
        setToken(null);
        setUser(null);
        clearAuth();
        socket.disconnect();
      }
    }),
    [ready, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
