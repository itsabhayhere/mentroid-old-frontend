// src/context/AuthContext.jsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api from "../../lib/axios";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);   // merged user + profile
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      // 1) Fetch basic user
      const me = await api.get("/user/auth/me");

      // 2) Fetch profile
      let profileData = {};
      try {
        const p = await api.get("/user/profile/get");
        profileData = p.data.profile;
      } catch (err) {
        // no profile yet → no crash
        profileData = {};
      }

      // 3) Merge both
      setUser({
        ...me.data.user,
        ...profileData,
      });
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // INIT
  useEffect(() => {
    fetchUser();
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/user/auth/login", { email, password });
    await fetchUser(); // IMPORTANT
    return res.data;
  };

  const logout = async () => {
    await api.post("/user/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refetch: fetchUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
