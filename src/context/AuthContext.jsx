/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import API from "../api/axios";

const AuthContext = createContext(null);
const SIGNED_OUT_KEY = "teslalab_signed_out";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    if (localStorage.getItem(SIGNED_OUT_KEY) === "true") {
      setUser(null);
      setLoading(false);
      return null;
    }

    try {
      const response = await API.get("/auth/me");
      setUser(response.data.user);
      return response.data.user;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (credentials) => {
    localStorage.removeItem(SIGNED_OUT_KEY);
    const response = await API.post("/auth/login", credentials);
    setUser(response.data.user);
    return response.data;
  }, []);

  const logout = useCallback(() => {
    localStorage.setItem(SIGNED_OUT_KEY, "true");
    setUser(null);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refreshUser();
  }, [refreshUser]);

  const value = useMemo(() => ({
    isAuthenticated: Boolean(user),
    loading,
    login,
    logout,
    refreshUser,
    setUser,
    user
  }), [loading, login, logout, refreshUser, user]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
