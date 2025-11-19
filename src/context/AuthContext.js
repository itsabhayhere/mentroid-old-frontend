"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api from "../lib/axios";
import Cookies from "js-cookie";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      setLoading(true);

      // Correct backend route: /api/user/auth/me
      const meRes = await api.get("/user/auth/me");
      const userData = meRes.data.user;

      setUser(userData);
    } catch (err) {
      console.log("Not logged in or token expired");
      setUser(null);
      Cookies.remove("user");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // Login -> /api/user/auth/login
  const login = async (email, password) => {
    try {
      const res = await api.post("/user/auth/login", { email, password });

      await fetchUser();
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  // Logout -> /api/user/auth/logout
  const logout = async () => {
    try {
      await api.post("/user/auth/logout");
    } catch {}

    finally {
      setUser(null);
      Cookies.remove("user");
      window.location.href = "/login";
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refetch: fetchUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
