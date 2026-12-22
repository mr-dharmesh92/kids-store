import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api";
import { AuthContext } from "./useAuth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [backendAvailable, setBackendAvailable] = useState(false);
  const [dbReady, setDbReady] = useState(false);

  const refreshMe = useCallback(async () => {
    try {
      const { data: health } = await api.get("/health");
      setBackendAvailable(Boolean(health?.ok));
      setDbReady(Boolean(health?.db?.ready));
    } catch {
      setBackendAvailable(false);
      setDbReady(false);
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { data: health } = await api.get("/health");
        if (!active) return;
        setBackendAvailable(Boolean(health?.ok));
        setDbReady(Boolean(health?.db?.ready));
      } catch {
        if (!active) return;
        setBackendAvailable(false);
        setDbReady(false);
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get("/auth/me");
        if (active) setUser(data.user || null);
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    setUser(data.user);
    setBackendAvailable(true);
    setDbReady(true);
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    setUser(data.user);
    setBackendAvailable(true);
    setDbReady(true);
    return data;
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        backendAvailable,
        dbReady,
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
        refreshMe,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
